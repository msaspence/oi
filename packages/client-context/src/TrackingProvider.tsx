import type { CaptureOptions, EventName, Properties } from 'posthog-js'
import { posthog } from 'posthog-js'
import { PostHogFeature, PostHogProvider } from 'posthog-js/react'
import { usePostHog } from 'posthog-js/react'
import type { ComponentProps } from 'react'
import { useMount } from 'react-use'
import { useDebouncedCallback } from 'use-debounce'

import { getConfig } from '@msaspence/config'

export {
  useActiveFeatureFlags,
  useFeatureFlagEnabled,
  useFeatureFlagPayload,
  useFeatureFlagVariantKey,
} from 'posthog-js/react'

const trackingEnabled = getConfig('posthog.trackingEnabled')
const enabled = getConfig('posthog.enabled')

export function Feature({
  match,
  ...props
}: ComponentProps<typeof PostHogFeature> & { flag: string }) {
  if (!enabled) return props.children
  return <PostHogFeature match={match ?? true} {...props} />
}

if (enabled) {
  posthog.init(getConfig('posthog.apiKey', 'string'), {
    api_host: getConfig('posthog.host', 'string'),
    capture_pageview: 'history_change',
  })
  posthog.register({ app: '@msaspence/checkout-assistant' })

  const refreshFlagsEveryMs =
    (getConfig('posthog.refreshFlagsEverySeconds', 'number') ?? 60) * 1000
  setInterval(() => {
    ;(typeof requestIdleCallback === 'function'
      ? requestIdleCallback
      : (fn: () => void) => fn())(() => {
      posthog.reloadFeatureFlags()
    })
  }, refreshFlagsEveryMs)
}

// eslint-disable-next-line @typescript-eslint/no-empty-function
function noop() {}
const tracking = { capture: noop, identify: noop, alias: noop, register: noop }
export function useTracking() {
  const posthog = usePostHog()
  return trackingEnabled && enabled ? posthog : tracking
}
export function TrackingProvider({ children }: { children: React.ReactNode }) {
  if (enabled)
    return <PostHogProvider client={posthog}>{children}</PostHogProvider>
  return children
}

export function useCaptureOnMount(
  eventName?: EventName,
  properties?: Properties | null,
  options?: CaptureOptions,
) {
  const tracking = useTracking()
  useMount(() => {
    if (eventName) tracking.capture(eventName, properties, options)
  })
}

export function useCaptureEvent({ debounce }: { debounce?: number } = {}) {
  const tracking = useTracking()
  return useDebouncedCallback(tracking.capture.bind(tracking), debounce ?? 0)
}

export function useIdentify() {
  const tracking = useTracking()
  return tracking.identify.bind(tracking)
}

// Extend the Window interface to include 'flags'
declare global {
  interface Window {
    flags: {
      override: (flags: { [flag: string]: boolean }) => void
      enable: (flag: string) => void
      disable: (flag: string) => void
      resetOverrides: () => void
      reload: () => void
    }
  }
}

let flagOverrides: { [flag: string]: boolean } = {}
export function overrideFlags(flags: { [flag: string]: boolean }) {
  flagOverrides = { ...flagOverrides, ...flags }
  posthog.featureFlags.overrideFeatureFlags({ flags: flagOverrides })
}

window.flags = {
  override: overrideFlags,
  enable: (flag: string) => overrideFlags({ [flag]: true }),
  disable: (flag: string) => overrideFlags({ [flag]: false }),
  resetOverrides: () => {
    flagOverrides = {}
    posthog.featureFlags.overrideFeatureFlags({ flags: flagOverrides })
  },
  reload: () => {
    posthog.reloadFeatureFlags()
  },
}

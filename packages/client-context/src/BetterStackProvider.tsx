import { getConfig, hasConfig } from '@msaspence/config'

declare global {
  interface Window {
    betterstack?: BetterStackClient
  }
}

type BetterStackConfig = {
  autoPageview?: boolean
  debug?: boolean
  environment?: string
  release?: string
}

type BetterStackClient = {
  (...args: unknown[]): void
  l?: number
  q?: unknown[][]
}

function getBetterStackToken() {
  if (!hasConfig('betterStack.frontend.token')) {
    return null
  }
  return getConfig('betterStack.frontend.token', 'string')
}

function getBetterStackConfig(): BetterStackConfig {
  return {
    autoPageview: getConfig('betterStack.frontend.autoPageview', 'boolean'),
    debug: getConfig('betterStack.frontend.debug', 'boolean'),
    environment:
      (hasConfig('betterStack.frontend.environment') &&
        getConfig('betterStack.frontend.environment', 'string')) ||
      process.env.NODE_ENV ||
      'development',
    release:
      (hasConfig('commitSha') && getConfig('commitSha', 'string')) || undefined,
  }
}

export function isBetterStackFrontendEnabled() {
  const token = getBetterStackToken()

  return Boolean(token)
}

export function initializeBetterStack() {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return
  }

  const token = getBetterStackToken()
  if (!token) {
    return
  }

  if (!window.betterstack) {
    const queueingClient: BetterStackClient = (...args: unknown[]) => {
      queueingClient.q = queueingClient.q || []
      queueingClient.q.push(args)
    }
    queueingClient.l = Date.now()
    window.betterstack = queueingClient

    const script = document.createElement('script')
    script.async = true
    script.crossOrigin = 'anonymous'
    script.dataset.betterstackToken = token
    script.src = `https://betterstack.net/b.js?t=${encodeURIComponent(token)}`
    document.head.appendChild(script)
  }

  window.betterstack('init', getBetterStackConfig())
}

export function BetterStackProvider({
  children,
}: {
  children: React.ReactNode
}) {
  initializeBetterStack()

  return children
}

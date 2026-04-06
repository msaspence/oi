import { act } from '@testing-library/react'
import * as matchers from 'jest-extended'
import { configMocks } from 'jsdom-testing-mocks'
import { beforeEach, expect, vi } from 'vitest'

// import failOnConsole from 'vitest-fail-on-console'
import { clearMockedFlags, mockImage } from '@msaspence/test-tooling'

import '@msaspence/test-tooling/index.css'

// Only import jest-dom matchers in DOM environments
// This prevents "Node is not defined" errors in Node.js test environments
if (typeof window !== 'undefined') {
  await import('@testing-library/jest-dom/vitest')
}

// if (process.env.CI) {
//   failOnConsole({
//     shouldFailOnLog: true,
//     shouldFailOnWarn: true,
//     shouldFailOnError: true,
//   })
// }
configMocks({ act })

mockImage()

// Clear all mocks before each test
beforeEach(() => {
  try {
    vi.runOnlyPendingTimers()
  } catch (error) {
    if (
      !(
        error instanceof Error &&
        error.message.includes('Timers are not mocked.')
      )
    ) {
      throw error
    }
  }
  vi.useRealTimers()
  vi.clearAllMocks()
  clearMockedFlags()
})

expect.extend(matchers)

// @ts-expect-error - Adding custom global for React testing
globalThis.REACT_FALLBACK_THROTTLE_MS = 10
// @ts-expect-error - Adding jest compatibility for existing tests
;(globalThis.jest as Record<string, unknown>) = {
  advanceTimersByTime: vi.advanceTimersByTime.bind(vi),
}

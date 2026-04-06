import { screen, waitForElementToBeRemoved } from '@testing-library/react'

// Waits for the "deferred-content-pending" test id to disappear. If it's already
// gone, resolve immediately instead of throwing (which is what
// waitForElementToBeRemoved would do when given an element that is not present).
// Sometimes the deferred value resolves so quickly that it is effectively not deferred
export function deferredContent(): Promise<void> {
  const el = screen.queryByTestId('deferred-content-pending')
  if (!el) {
    return Promise.resolve()
  }
  return waitForElementToBeRemoved(el)
}

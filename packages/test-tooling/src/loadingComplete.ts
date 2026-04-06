import { screen, waitForElementToBeRemoved } from '@testing-library/react'

export function loadingComplete() {
  const suspenseBoundary = screen.queryByTestId('suspense-boundary')
  if (!suspenseBoundary) return Promise.resolve()
  return waitForElementToBeRemoved(suspenseBoundary)
}

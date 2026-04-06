import { waitFor } from '@testing-library/react'

type LocationLike = { pathname: string }

type WindowLike = { location: LocationLike }

type GlobalWithOptionalWindow = typeof globalThis & { window?: unknown }

function hasWindow(
  globalObject: typeof globalThis,
): globalObject is typeof globalThis & { window: WindowLike } {
  const candidate = (globalObject as GlobalWithOptionalWindow).window
  if (typeof candidate !== 'object' || candidate === null) {
    return false
  }
  const location = (candidate as { location?: unknown }).location
  if (typeof location !== 'object' || location === null) {
    return false
  }
  return typeof (location as { pathname?: unknown }).pathname === 'string'
}

function getWindow(): WindowLike {
  const globalObject = globalThis
  if (hasWindow(globalObject)) {
    return globalObject.window
  }
  throw new Error('window is not defined')
}

export async function waitForLocation(
  location: string,
  options?: Parameters<typeof waitFor>[1], // same options as waitFor (timeout, interval)
): Promise<void> {
  const browserWindow = getWindow()
  await waitFor(async () => {
    if (
      typeof browserWindow !== 'undefined' &&
      browserWindow.location.pathname !== location
    ) {
      throw new Error(
        `Location never matched ${location}, got ${browserWindow.location.pathname}`,
      )
    }
  }, options)
}

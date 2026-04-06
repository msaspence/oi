import { useMemo, useState } from 'react'
import { type Location, useLocation } from 'react-router'

// Hook to store the current location at close
// this value can then be used to keep the correct content
// in a dialog during close animation

export function useFreezableLocation() {
  const location = useLocation()
  const [frozenLocation, setFrozenLocation] = useState<Location | undefined>(
    undefined,
  )

  return useMemo(
    () => ({
      ...(frozenLocation ?? location),
      frozen: !!frozenLocation,
      freeze: () => {
        setFrozenLocation(location)
      },
      unfreeze: () => {
        setFrozenLocation(undefined)
      },
    }),
    [frozenLocation, location],
  )
}

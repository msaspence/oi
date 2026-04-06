import type { Dispatch, SetStateAction } from 'react'
import { useState } from 'react'
import { useLocalStorage } from 'react-use'

export function usePersistedState<T>(
  key: string | undefined,
  defaultValue: T | undefined,
  options?: Parameters<typeof useLocalStorage<T>>[2],
): [T | undefined, Dispatch<SetStateAction<T | undefined>>, () => void] {
  const persisted = useLocalStorage<T>(
    key ?? '__usePersistedState_noop__',
    defaultValue,
    options,
  )
  const [unpersisted, setUnpersisted] = useState<T | undefined>(defaultValue)
  return key
    ? persisted
    : [
        unpersisted,
        setUnpersisted,
        () => {
          setUnpersisted(undefined)
        },
      ]
}

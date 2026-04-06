import { useMemo } from 'react'

import { useTemporaryValue } from './useTemporaryValue.ts'

export function useTemporaryFlag(initialValue = false) {
  const [value, setValue] = useTemporaryValue<boolean>(initialValue)
  return useMemo(
    () => [value, (expiresIn = 3000) => setValue(true, expiresIn)] as const,
    [setValue, value],
  )
}

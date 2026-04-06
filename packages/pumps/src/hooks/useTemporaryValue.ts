import { useEffect, useMemo, useRef, useState } from 'react'

export function useTemporaryValue<T>(emptyValue: T) {
  const timeoutRef = useRef<null | ReturnType<typeof setTimeout>>(null)
  const [value, setRawValue] = useState<T>(emptyValue)

  useEffect(
    () => () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    },
    [],
  )
  return useMemo(
    () =>
      [
        value,
        (newValue: T, expiresIn = 3000) => {
          setRawValue(newValue)
          if (timeoutRef.current) {
            clearTimeout(timeoutRef.current)
          }
          timeoutRef.current = setTimeout(() => {
            setRawValue(emptyValue)
          }, expiresIn)
        },
      ] as const,
    [emptyValue, value, setRawValue],
  )
}

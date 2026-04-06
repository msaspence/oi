import { useRef } from 'react'

/**
 * Returns the last unfrozen value while `frozen` is true.
 * When `frozen` is false, it updates and returns the provided `value`.
 *
 * Useful for pausing value changes during transitions or animations.
 *
 * @param value - The current value to expose when not frozen.
 * @param frozen - If true, keep returning the last unfrozen value.
 * @returns The last unfrozen value while frozen, otherwise the current value.
 */
export function useFreezableValue<T>(value: T, frozen: boolean): T {
  const lastValue = useRef<T>(value)
  if (!frozen) lastValue.current = value
  return lastValue.current
}

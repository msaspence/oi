import { useCallback, useEffect, useRef, useState } from 'react'

import { hasProperty } from '@msaspence/types'

import { isMac } from '../isMac.ts'

/**
 * `useKeyPress` is a hook that tracks if a specified key is being pressed.
 * It's useful for handling keyboard shortcuts or navigation.
 *
 * @param targetKey - The key to monitor.
 * @param options - (Optional) Additional options including debounce timing and global scope setting.
 * @return - A boolean state indicating if the target key is currently pressed.
 */

export function useKeyPress(
  key: string,
  options: {
    debounce?: number
    targetElement?: EventTarget | null
    onDown?: (event: Event) => void
    onUp?: (event: Event) => void
  } = {},
) {
  const [keyPressed, setKeyPressed] = useState<boolean>(false)
  const debounceTimeout = useRef<number | null>(null)
  const { debounce = 0, targetElement = null, onDown, onUp } = options

  const handleKeyEvent = useCallback(
    (event: Event) => {
      if (matchesKeys(key, event) || event.type === 'blur') {
        if (debounceTimeout.current) clearTimeout(debounceTimeout.current)

        debounceTimeout.current = window.setTimeout(() => {
          setKeyPressed(event.type === 'keydown')
        }, debounce)

        if (event.type === 'keydown') {
          onDown?.(event)
        } else if (event.type === 'keyup') {
          onUp?.(event)
        }
      }
    },
    [key, debounce, onDown, onUp],
  )
  useEffect(() => {
    const target: EventTarget = targetElement || window
    target.addEventListener('keydown', handleKeyEvent)
    target.addEventListener('keyup', handleKeyEvent)
    target.addEventListener('blur', handleKeyEvent)

    return () => {
      target.removeEventListener('keydown', handleKeyEvent)
      target.removeEventListener('keyup', handleKeyEvent)
      target.removeEventListener('blur', handleKeyEvent)
      if (debounceTimeout.current) clearTimeout(debounceTimeout.current)
    }
  }, [handleKeyEvent, targetElement])

  return keyPressed
}

function matchesKeys(key: string, event: Event) {
  const keys = key.replace('cmd', isMac ? 'meta' : 'ctrl').split('+')
  const primaryKey = keys[keys.length - 1]?.replace('ctrl', 'control')
  const modifiers = keys.slice(0, keys.length - 1)
  if (!primaryKey) return false

  return (
    (((hasProperty(event, 'key') &&
      typeof event.key === 'string' &&
      event.key.toLowerCase() === primaryKey.toLowerCase()) ||
      (hasProperty(event, 'code') &&
        typeof event.code === 'string' &&
        event.code.toLowerCase() ===
          primaryKey
            .toLowerCase()
            .replace(/([a-z])/, 'key$1')
            .replace(/(\d)/, 'digit$1'))) &&
      modifiers.every((modifier) => {
        return (
          hasProperty(event, `${modifier}Key`) &&
          event[`${modifier}Key`] === true
        )
      })) ||
    (event.type === 'blur' && modifiers.length > 0)
  )
}

import type { Dispatch, ReactNode, SetStateAction } from 'react'
import { createContext, useContext, useEffect, useState } from 'react'

import { getConfig } from '@msaspence/config'

let globalSetGlobalSwitch: Dispatch<SetStateAction<boolean | null>> | null =
  null
const DEBUG_MODE_STORAGE_KEY = '@msaspence/debugMode'

function loadStoredDebugMode(): boolean | null {
  if (typeof window === 'undefined') return null
  try {
    const value = window.localStorage.getItem(DEBUG_MODE_STORAGE_KEY)
    if (value === 'true') return true
    if (value === 'false') return false
  } catch {
    // Ignore storage read failures.
  }
  return null
}

function noop() {
  // no operation
}
const DebugContext = createContext<{
  isDebugMode: boolean
  setDebugMode: (enabled: boolean) => void
  toggleDebugMode: () => void
  default?: true
}>({
  isDebugMode: false,
  setDebugMode: noop,
  toggleDebugMode: noop,
  default: true,
})

export function DebugModeProvider({
  children,
  value: valueProp,
}: {
  children: ReactNode
  value?: boolean
}) {
  const existingContext = useContext(DebugContext)
  if (existingContext && !existingContext.default) {
    throw new Error(
      'DebugModeProvider cannot be nested within another DebugModeProvider',
    )
  }
  const [valueState, setValueState] = useState<boolean | null>(
    loadStoredDebugMode,
  )
  globalSetGlobalSwitch = setValueState

  const isDebugMode =
    valueState ?? valueProp ?? getConfig('debugMode', 'boolean')

  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      if (valueState === null) {
        window.localStorage.removeItem(DEBUG_MODE_STORAGE_KEY)
      } else {
        window.localStorage.setItem(DEBUG_MODE_STORAGE_KEY, String(valueState))
      }
    } catch {
      // Ignore storage write failures.
    }
  }, [valueState])

  return (
    <DebugContext.Provider
      value={{
        isDebugMode,
        setDebugMode: setValueState,
        toggleDebugMode: () =>
          setValueState(
            (prev) => !(prev ?? valueProp ?? getConfig('debugMode', 'boolean')),
          ),
      }}
    >
      {children}
    </DebugContext.Provider>
  )
}

export function useDebugMode() {
  const context = useContext(DebugContext)

  return context
}

window.debugMode = {
  enable: () => globalSetGlobalSwitch?.(true),
  disable: () => globalSetGlobalSwitch?.(false),
  toggle: () => globalSetGlobalSwitch?.((value) => !value),
  reset: () => globalSetGlobalSwitch?.(null),
}

declare global {
  interface Window {
    debugMode: {
      enable: () => void
      disable: () => void
      toggle: () => void
      reset: () => void
    }
  }
}

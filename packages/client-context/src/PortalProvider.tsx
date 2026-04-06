import type { ReactNode } from 'react'
import { createContext, useContext, useMemo, useState } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

import { useTheme } from './Theme/ThemeProvider.tsx'

export const PortalContext = createContext<{
  dark: HTMLElement
  light: HTMLElement
}>({ dark: document.body, light: document.body })

export function PortalProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState<HTMLElement>(document.body)
  const [light, setLight] = useState<HTMLElement>(document.body)
  const value = useMemo(() => ({ dark, light }), [dark, light])
  return (
    <PortalContext.Provider value={value}>
      {children}
      <div
        className={cx('dark', css({ color: 'foreground' }))}
        ref={(node) => {
          setDark(node ?? document.body)
        }}
      />
      <div
        className={cx('light', css({ color: 'foreground' }))}
        ref={(node) => {
          setLight(node ?? document.body)
        }}
      />
    </PortalContext.Provider>
  )
}

export function usePortalContainer() {
  const { dark, light } = useContext(PortalContext)
  const { theme } = useTheme()
  return theme === 'dark' ? dark : light
}

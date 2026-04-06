import { Slot } from '@radix-ui/react-slot'
import { type ReactNode, useMemo } from 'react'

import { type Theme, ThemeContext, useTheme } from '@msaspence/client-context'
import { css, cx } from '@msaspence/styled-system/css'

export function InvertTheme({
  asChild,
  className,
  enabled = true,
  children,
}: {
  asChild?: boolean
  className?: string
  enabled?: boolean
  children: ReactNode
}) {
  const Comp = asChild ? Slot : 'div'
  const { theme, setTheme } = useTheme()
  const invertedTheme: Theme = theme === 'light' ? 'dark' : 'light'

  const value = useMemo(() => ({ theme: invertedTheme, setTheme }), [invertedTheme, setTheme])

  if (!enabled) return children
  return (
    <ThemeContext.Provider value={value}>
      <Comp
        className={cx(
          className,
          css({ color: 'foreground' }),
          `theme ${invertedTheme}`,
        )}
      >
        {children}
      </Comp>
    </ThemeContext.Provider>
  )
}

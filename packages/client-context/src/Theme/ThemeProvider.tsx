import {
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useState,
} from 'react'

import { cva, cx } from '@msaspence/styled-system/css'

export type Theme = 'light' | 'dark'

export const ThemeContext = createContext<{
  theme: Theme
  setTheme: (theme: Theme) => void
}>({
  theme: 'light',
  setTheme: (_: Theme) => {
    // Noop
  },
})

const styles = cva({
  base: { background: 'background', color: 'foreground', textStyle: 'body' },
  variants: { padded: { true: { padding: '20px' }, false: {} } },
})

export function ThemeProvider({
  children,
  theme: themeProp,
  initialTheme = 'light',
  padded = false,
}: {
  children: ReactNode
  theme?: Theme
  padded?: boolean
  initialTheme?: Theme
}) {
  const [themeState, setTheme] = useState<Theme>(initialTheme)
  const theme = themeProp ?? themeState
  const value = useMemo(() => ({ theme: theme, setTheme }), [theme, setTheme])
  return (
    <ThemeContext.Provider value={value}>
      <div className={cx(`theme ${theme}`, styles({ padded }))}>{children}</div>
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

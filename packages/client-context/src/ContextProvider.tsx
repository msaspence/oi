import type { ReactNode } from 'react'
import { BrowserRouter } from 'react-router'

import { BetterStackErrorTrackingProvider } from './BetterStackErrorTrackingProvider.tsx'
import { DebugModeProvider } from './DebugProvider/index.ts'
import { StatusRoutes } from './Status/index.ts'
import type { Theme } from './Theme/index.ts'
import { ThemeProvider } from './Theme/index.ts'
import { PortalProvider } from './PortalProvider.tsx'
import { QueryProvider } from './QueryProvider.tsx'
import { TrackingProvider } from './TrackingProvider.tsx'
export function ContextProvider({
  children,
  theme,
  package: packageName,
}: {
  children: ReactNode
  theme?: Theme
  package?: string
}) {
  return (
    <DebugModeProvider>
      <BetterStackErrorTrackingProvider
        package={packageName ?? '@msaspence/unknown'}
      >
        <TrackingProvider>
          <BrowserRouter>
            <QueryProvider>
              <ThemeProvider theme={theme}>
                <PortalProvider>
                  <StatusRoutes>{children}</StatusRoutes>
                </PortalProvider>
              </ThemeProvider>
            </QueryProvider>
          </BrowserRouter>
        </TrackingProvider>
      </BetterStackErrorTrackingProvider>
    </DebugModeProvider>
  )
}

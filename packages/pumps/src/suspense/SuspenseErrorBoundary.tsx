import type { ComponentProps, ErrorInfo, ReactNode } from 'react'
import { Component } from 'react'
import { Suspense, useMemo } from 'react'

import { type AuthenticationLocation, ErrorScreen } from './ErrorScreen.tsx'
import { LoadingScreen } from './LoadingScreen.tsx'

export function SuspenseErrorBoundary({
  authenticationLocation,
  callback,
  children,
  fallbackUI: PropsFallbackUI = ErrorScreen,
}: {
  authenticationLocation?: AuthenticationLocation
  callback?: (error: Error, info: string) => void
  children: ReactNode
  fallbackUI?: typeof ErrorScreen
}) {
  const FallbackUI = useMemo(
    () =>
      function FallbackUI(props: ComponentProps<typeof ErrorScreen>) {
        return (
          <PropsFallbackUI
            authenticationLocation={authenticationLocation}
            {...props}
          />
        )
      },
    [PropsFallbackUI, authenticationLocation],
  )
  return (
    <LocalErrorBoundary callback={callback} fallbackUI={FallbackUI}>
      <Suspense fallback={<LoadingScreen />}>{children}</Suspense>
    </LocalErrorBoundary>
  )
}

class LocalErrorBoundary extends Component<
  {
    callback?: (error: Error, info: string) => void
    children: ReactNode
    fallbackUI: typeof ErrorScreen
  },
  { error: Error | null }
> {
  public override state = { error: null }

  public static getDerivedStateFromError(error: Error) {
    return { error }
  }

  public override componentDidCatch(error: Error, info: ErrorInfo) {
    this.props.callback?.(error, info.componentStack ?? '')
  }

  public override render() {
    if (this.state.error) {
      const FallbackUI = this.props.fallbackUI
      return <FallbackUI error={this.state.error} resetError={() => this.setState({ error: null })} />
    }

    return this.props.children
  }
}

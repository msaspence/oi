import { useQueryErrorResetBoundary } from '@tanstack/react-query'
import type { ComponentProps } from 'react'
import { useCallback } from 'react'
import { Navigate } from 'react-router'

import { css } from '@msaspence/styled-system/css'
import { hasProperty, hasStatus } from '@msaspence/types'

import { Button } from '../controls/Button/index.ts'
import {
  Debug,
  DebugInspectorCollapsible,
  DebugInspectorContent,
  DebugInspectorData,
  DebugInspectorHeader,
} from '../debug/index.ts'
import { InfoScreen } from '../InfoScreen.tsx'

export type AuthenticationLocation = ComponentProps<typeof Navigate>

export function ErrorScreen({
  error,
  resetError,
  authenticationLocation = {
    to: '/login',
    replace: true,
    state: {
      alert: {
        title: 'Authentication Required',
        message: 'Session expired. Please log in again.',
      },
    },
  },
}: {
  authenticationLocation?: AuthenticationLocation
  error: Error | null
  resetError?: () => void
}) {
  const { reset: resetQuery } = useQueryErrorResetBoundary()
  const handleReset = useCallback(() => {
    resetQuery()
    resetError?.()
  }, [resetQuery, resetError])

  if (error === null) {
    return null
  }
  if (hasStatus(error, 401) || authenticationExpired(error)) {
    return <Navigate {...authenticationLocation} replace />
  }

  return (
    <InfoScreen
      description="Our team has been notified. It's possible that this is a temporary issue, so please try again later."
      title="Sorry, something went wrong"
    >
      <Button
        onClick={() => {
          handleReset()
          window.location.reload()
        }}
      >
        Refresh Page
      </Button>
      <Debug>
        <DebugInspectorCollapsible className={css.raw({ marginTop: 4 })}>
          <DebugInspectorHeader state="error" title={error.message} />
          <DebugInspectorContent>
            {error.message}
            <DebugInspectorData
              color="destructive"
              data={error.stack}
              label="Stacktrace"
              language={false}
            />
            <DebugInspectorData data={error} label="Error Details" />
          </DebugInspectorContent>
        </DebugInspectorCollapsible>
      </Debug>
    </InfoScreen>
  )
}

function authenticationExpired(error: Error): boolean {
  return (
    hasStatus(error, 403) &&
    hasProperty(error, 'body') &&
    hasProperty(error.body, 'error') &&
    error.body.error === 'AuthenticationExpired'
  )
}

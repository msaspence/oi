import { useSuspenseQuery } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router'

import { QueryProvider } from '@msaspence/client-context'
import { waitForLocation } from '@msaspence/test-tooling'

import { SuspenseErrorBoundary } from './SuspenseErrorBoundary.tsx'

function renderSuspendedComponent({
  queryFn,
}: {
  queryFn: () => Promise<string>
}) {
  return render(
    <QueryProvider>
      <BrowserRouter>
        <SuspenseErrorBoundary>
          <SuspendingComponent queryFn={queryFn} />
        </SuspenseErrorBoundary>
      </BrowserRouter>
    </QueryProvider>,
  )
}

function SuspendingComponent({ queryFn }: { queryFn: () => Promise<string> }) {
  const { data } = useSuspenseQuery({ queryKey: ['data'], queryFn: queryFn })
  return <div>Resolved value: {data}</div>
}
describe('SuspenseErrorBoundary', () => {
  it('should render the loading screen initially and then the resolved component', async () => {
    expect.assertions(2)
    renderSuspendedComponent({ queryFn: () => Promise.resolve('data') })
    expect(screen.getByRole('progressbar')).toBeVisible()
    expect(await screen.findByText('Resolved value: data')).toBeVisible()
  })

  it('should render the error screen when an error occurs', async () => {
    expect.assertions(1)
    renderSuspendedComponent({
      queryFn: () => {
        throw new Error('Test error')
      },
    })
    expect(await screen.findByText('Sorry, something went wrong')).toBeVisible()
  })

  it('should redirect authentication errors to /login', async () => {
    expect.assertions(2)
    renderSuspendedComponent({
      queryFn: () => {
        const error = new Error('Test error')
        //@ts-expect-error - Simulate authentication error
        error.status = 401
        throw error
      },
    })
    await waitForLocation('/login')
    expect(document.location.pathname).toBe('/login')
    expect(window.history.state).toMatchObject({
      usr: {
        alert: {
          message: 'Session expired. Please log in again.',
          title: 'Authentication Required',
        },
      },
    })
  })

  it('should redirect authentication expired errors to /login', async () => {
    expect.assertions(2)
    renderSuspendedComponent({
      queryFn: async () => {
        const error = new Error('Test error')
        //@ts-expect-error - Simulate authentication error
        error.status = 403
        //@ts-expect-error - Simulate authentication error
        error.body = { error: 'AuthenticationExpired' }
        throw error
      },
    })
    await waitForLocation('/login')
    expect(document.location.pathname).toBe('/login')
    expect(window.history.state).toMatchObject({
      usr: {
        alert: {
          message: 'Session expired. Please log in again.',
          title: 'Authentication Required',
        },
      },
    })
  })
})

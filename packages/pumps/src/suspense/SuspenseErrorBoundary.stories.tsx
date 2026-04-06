import type { Meta, StoryObj } from '@storybook/react-vite'
import { createContext, use, useContext, useMemo, useState } from 'react'

import { Button, ButtonGroup } from '../controls/Button/Button.tsx'
import { SuspenseErrorBoundary } from './SuspenseErrorBoundary.tsx'

const meta = { component: SuspenseErrorBoundary } satisfies Meta<
  typeof SuspenseErrorBoundary
>

export default meta

type Story = StoryObj<typeof meta>
export const Primary: Story = {
  args: { children: <div>Test content</div> },
  render: (args) => (
    <SuspendedProvider>
      <SuspenseErrorBoundary {...args}>
        <SuspendingComponent />
      </SuspenseErrorBoundary>
    </SuspendedProvider>
  ),
}

// Cache the promise outside the component so it's not recreated on every render
const cachedPromise = new Promise<string>((resolve) => {
  setTimeout(() => resolve('resolved value'), 2000)
})

function SuspendingComponent() {
  const promiseOrError = useContext(suspendingContext)
  if (promiseOrError instanceof Error) throw promiseOrError
  const value = use(promiseOrError)
  return <div>Resolved value: {value}</div>
}

const suspendingContext = createContext<Promise<string> | Error>(cachedPromise)

function SuspendedProvider({ children }: { children: React.ReactNode }) {
  const [isResolved, setIsResolved] = useState(false)
  const [resolve, setResolve] = useState(() => (_: string) => {
    // noop
  })
  const [reject, setReject] = useState(() => (_: Error) => {
    // noop
  })
  const initialPromise = useMemo(
    () =>
      new Promise<string>((resolve, reject) => {
        setResolve(() => resolve)
        setReject(() => reject)
      }),
    [],
  )
  const [promise, setPromise] = useState<Promise<string> | Error>(
    initialPromise,
  )
  return (
    <suspendingContext.Provider value={promise}>
      {children}
      <ButtonGroup>
        <Button
          onClick={() => {
            resolve('new value')
            setIsResolved(true)
          }}
        >
          Resolve Promise
        </Button>
        <Button onClick={() => setPromise(new Error('Failed'))}>
          Reject Promise
        </Button>
        <Button
          onClick={() => {
            if (!isResolved) return
            setIsResolved(false)
            setPromise(
              new Promise<string>((resolve) => {
                setResolve(() => resolve)
                setReject(() => reject)
              }),
            )
          }}
        >
          Reset to pending promise
        </Button>
      </ButtonGroup>
    </suspendingContext.Provider>
  )
}

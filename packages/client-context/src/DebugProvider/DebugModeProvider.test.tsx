// @vitest-environment happy-dom
import { act, render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import * as config from '@msaspence/config'

import { DebugModeProvider, useDebugMode } from './DebugModeProvider.tsx'

vi.mock('@msaspence/config', () => ({ getConfig: vi.fn(), hasConfig: vi.fn() }))

function TestComponent() {
  const { isDebugMode } = useDebugMode()
  return (
    <div data-testid="debug-status">{isDebugMode ? 'enabled' : 'disabled'}</div>
  )
}

describe('DebugModeProvider and useDebugMode', () => {
  it('persists debug mode across remounts', () => {
    expect.assertions(2)
    vi.mocked(config.hasConfig).mockReturnValue(false)
    vi.mocked(config.getConfig).mockReturnValue(false)

    const view = render(
      <DebugModeProvider>
        <TestComponent />
      </DebugModeProvider>,
    )

    act(() => {
      window.debugMode.enable()
    })
    expect(screen.getByTestId('debug-status')).toHaveTextContent('enabled')

    view.unmount()

    render(
      <DebugModeProvider>
        <TestComponent />
      </DebugModeProvider>,
    )
    expect(screen.getByTestId('debug-status')).toHaveTextContent('enabled')
  })

  it('provides false when debug config is not set', () => {
    expect.assertions(1)
    vi.mocked(config.hasConfig).mockReturnValue(false)

    render(
      <DebugModeProvider>
        <TestComponent />
      </DebugModeProvider>,
    )

    expect(screen.getByTestId('debug-status')).toHaveTextContent('disabled')
  })

  it('provides true when debug config is boolean true', () => {
    expect.assertions(1)
    vi.mocked(config.hasConfig).mockReturnValue(true)
    vi.mocked(config.getConfig).mockReturnValue(true)

    render(
      <DebugModeProvider>
        <TestComponent />
      </DebugModeProvider>,
    )

    expect(screen.getByTestId('debug-status')).toHaveTextContent('enabled')
  })

  it('provides false when debug config is boolean false', () => {
    expect.assertions(1)
    vi.mocked(config.hasConfig).mockReturnValue(true)
    vi.mocked(config.getConfig).mockReturnValue(false)

    render(
      <DebugModeProvider>
        <TestComponent />
      </DebugModeProvider>,
    )

    expect(screen.getByTestId('debug-status')).toHaveTextContent('disabled')
  })

  it('provides true when value prop is true (overrides config)', () => {
    expect.assertions(1)
    vi.mocked(config.hasConfig).mockReturnValue(false)

    render(
      <DebugModeProvider value={true}>
        <TestComponent />
      </DebugModeProvider>,
    )

    expect(screen.getByTestId('debug-status')).toHaveTextContent('enabled')
  })

  it('provides false when value prop is false (overrides config)', () => {
    expect.assertions(1)
    vi.mocked(config.hasConfig).mockReturnValue(true)
    vi.mocked(config.getConfig).mockReturnValue('true')

    render(
      <DebugModeProvider value={false}>
        <TestComponent />
      </DebugModeProvider>,
    )

    expect(screen.getByTestId('debug-status')).toHaveTextContent('disabled')
  })

  it('updates state via context methods', async () => {
    expect.assertions(3)
    vi.mocked(config.hasConfig).mockReturnValue(false)

    function InteractiveComponent() {
      const { isDebugMode, setDebugMode, toggleDebugMode } = useDebugMode()
      return (
        <div>
          <div data-testid="debug-status">
            {isDebugMode ? 'enabled' : 'disabled'}
          </div>
          <button
            onClick={() => {
              setDebugMode(true)
            }}
          >
            Enable
          </button>
          <button onClick={toggleDebugMode}>Toggle</button>
        </div>
      )
    }

    render(
      <DebugModeProvider value={false}>
        <InteractiveComponent />
      </DebugModeProvider>,
    )

    expect(screen.getByTestId('debug-status')).toHaveTextContent('disabled')

    const user = userEvent.setup()
    await user.click(screen.getByText('Enable'))
    expect(screen.getByTestId('debug-status')).toHaveTextContent('enabled')

    await user.click(screen.getByText('Toggle'))
    expect(screen.getByTestId('debug-status')).toHaveTextContent('disabled')
  })

  it('updates state via window.debugMode', async () => {
    expect.assertions(5)
    vi.mocked(config.hasConfig).mockReturnValue(false)

    render(
      <DebugModeProvider value={false}>
        <TestComponent />
      </DebugModeProvider>,
    )

    expect(screen.getByTestId('debug-status')).toHaveTextContent('disabled')

    act(() => {
      window.debugMode.enable()
    })
    expect(screen.getByTestId('debug-status')).toHaveTextContent('enabled')

    act(() => {
      window.debugMode.disable()
    })
    expect(screen.getByTestId('debug-status')).toHaveTextContent('disabled')

    act(() => {
      window.debugMode.toggle()
    })
    expect(screen.getByTestId('debug-status')).toHaveTextContent('enabled')

    act(() => {
      window.debugMode.reset()
    })
    expect(screen.getByTestId('debug-status')).toHaveTextContent('disabled')
  })
})

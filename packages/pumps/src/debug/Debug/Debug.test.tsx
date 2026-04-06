// @vitest-environment happy-dom
import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { DebugModeProvider } from '@msaspence/client-context'
import * as config from '@msaspence/config'

import { Debug } from './Debug.tsx'

vi.mock('@msaspence/config', () => ({ getConfig: vi.fn(), hasConfig: vi.fn() }))

describe('Debug', () => {
  it('returns null when debug mode is false', () => {
    expect.assertions(1)
    vi.mocked(config.hasConfig).mockReturnValue(false)

    render(
      <DebugModeProvider value={false}>
        <Debug>
          <div data-testid="debug-content">Debug Content</div>
        </Debug>
      </DebugModeProvider>,
    )

    expect(screen.queryByTestId('debug-content')).not.toBeInTheDocument()
  })

  it('returns children when debug mode is true', () => {
    expect.assertions(1)
    vi.mocked(config.hasConfig).mockReturnValue(true)
    vi.mocked(config.getConfig).mockReturnValue('true')

    render(
      <DebugModeProvider>
        <Debug>
          <div data-testid="debug-content">Debug Content</div>
        </Debug>
      </DebugModeProvider>,
    )

    expect(screen.getByTestId('debug-content')).toBeVisible()
  })

  it('returns children when value prop is true', () => {
    expect.assertions(1)

    render(
      <DebugModeProvider value={true}>
        <Debug>
          <div data-testid="debug-content">Debug Content</div>
        </Debug>
      </DebugModeProvider>,
    )

    expect(screen.getByTestId('debug-content')).toBeVisible()
  })
})

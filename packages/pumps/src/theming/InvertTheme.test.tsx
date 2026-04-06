import { render, screen } from '@testing-library/react'

import { ThemeProvider, useTheme } from '@msaspence/client-context'

import { InvertTheme } from './InvertTheme.tsx'

function ThemeDisplay() {
  const { theme } = useTheme()
  return <div data-testid="theme-display">{theme}</div>
}

describe('InvertTheme', () => {
  it.each([
    ['light', 'dark'],
    ['dark', 'light'],
  ] as const)('inverts theme from %s to %s', (initialTheme, expectedTheme) => {
    expect.assertions(1)
    render(
      <ThemeProvider theme={initialTheme}>
        <InvertTheme>
          <ThemeDisplay />
        </InvertTheme>
      </ThemeProvider>,
    )

    expect(screen.getByTestId('theme-display')).toHaveTextContent(expectedTheme)
  })

  it('inverts back to original theme when nested', () => {
    expect.assertions(2)
    render(
      <ThemeProvider theme="light">
        <InvertTheme>
          <ThemeDisplay />
          <InvertTheme>
            <div data-testid="nested-theme">
              <ThemeDisplay />
            </div>
          </InvertTheme>
        </InvertTheme>
      </ThemeProvider>,
    )

    const displays = screen.getAllByTestId('theme-display')
    expect(displays[0]).toHaveTextContent('dark')
    expect(displays[1]).toHaveTextContent('light')
  })
})

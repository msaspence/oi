// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect } from 'vitest'

import { ThemeProvider } from '@msaspence/client-context'

import { NotFoundScreen } from './NotFoundScreen.tsx'

describe('NotFoundScreen', () => {
  function renderNotFoundScreen(props = {}) {
    return render(
      <MemoryRouter>
        <ThemeProvider theme="light">
          <NotFoundScreen {...props} />
        </ThemeProvider>
      </MemoryRouter>,
    )
  }

  it('renders with default props', () => {
    expect.assertions(3)

    renderNotFoundScreen()

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Page Not Found',
    )
    expect(
      screen.getByText(
        "Sorry, there's nothing here. Double check your URL and try again.",
      ),
    ).toBeVisible()
    expect(screen.getByText('Go to homepage')).toBeVisible()
  })

  it('renders with custom title and description', () => {
    expect.assertions(2)

    const customProps = {
      title: 'Custom Not Found',
      description: 'Custom description text',
      navigateToText: 'Back to Dashboard',
      navigateToPath: '/dashboard',
    }

    renderNotFoundScreen(customProps)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Custom Not Found',
    )
    expect(screen.getByText('Custom description text')).toBeVisible()
  })

  it('does not render navigation button when navigateToPath is false', () => {
    expect.assertions(1)
    renderNotFoundScreen({
      navigateToPath: false,
      navigateToText: 'Should not appear',
    })
    expect(screen.queryByText('Should not appear')).not.toBeInTheDocument()
  })

  it('renders navigation button when navigateToPath is provided', () => {
    expect.assertions(2)

    renderNotFoundScreen({ navigateToPath: '/home', navigateToText: 'Home' })

    expect(screen.getByText('Home')).toBeVisible()
    expect(screen.getByRole('link')).toHaveAttribute('href', '/home')
  })
})

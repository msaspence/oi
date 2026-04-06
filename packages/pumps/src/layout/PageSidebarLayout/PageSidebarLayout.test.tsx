import { render, screen } from '@testing-library/react'

import { PageSidebarLayout } from './PageSidebarLayout.tsx'

describe('PageSidebarLayout', () => {
  it('renders main content', () => {
    expect.assertions(1)

    render(<PageSidebarLayout>Main Content</PageSidebarLayout>)
    expect(screen.getByText('Main Content')).toBeVisible()
  })

  it('renders sidebar content', () => {
    expect.assertions(1)

    render(
      <PageSidebarLayout sidebar="Sidebar Content">
        Main Content
      </PageSidebarLayout>,
    )
    expect(screen.getByText('Sidebar Content')).toBeVisible()
  })
})

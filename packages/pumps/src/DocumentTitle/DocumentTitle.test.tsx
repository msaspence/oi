// @vitest-environment happy-dom
import { render } from '@testing-library/react'

import { DocumentTitle } from './DocumentTitle.tsx'

describe('DocumentTitle', () => {
  it('sets the document title', () => {
    expect.assertions(1)

    render(<DocumentTitle>Test Title</DocumentTitle>)

    expect(document.title).toBe('Test Title')
  })

  it('updates the document title when children change', () => {
    expect.assertions(2)

    const { rerender } = render(<DocumentTitle>Initial Title</DocumentTitle>)
    expect(document.title).toBe('Initial Title')

    rerender(<DocumentTitle>Updated Title</DocumentTitle>)
    expect(document.title).toBe('Updated Title')
  })

  it('renders nothing (null)', () => {
    expect.assertions(1)

    const { container } = render(<DocumentTitle>Test Title</DocumentTitle>)

    expect(container.firstChild).toBeNull()
  })

  it.each([
    ['Simple text', 'Simple text'],
    ['Title with numbers 123', 'Title with numbers 123'],
    ['Title with special chars !@#$', 'Title with special chars !@#$'],
    ['', ''],
  ])('sets document title to "%s"', (title, expected) => {
    expect.assertions(1)

    render(<DocumentTitle>{title}</DocumentTitle>)

    expect(document.title).toBe(expected)
  })
})

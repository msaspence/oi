import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Priority } from './Priority.tsx'

describe('Priority', () => {
  it('renders with default priority and size', () => {
    expect.assertions(1)
    render(<Priority />)

    const button = screen.getByRole('button')
    expect(button).toBeInTheDocument()
  })

  it('renders with tooltip showing priority level when no label is shown', async () => {
    expect.assertions(1)
    render(<Priority priority="high" />)

    const button = screen.getByRole('button')
    await userEvent.hover(button)

    expect(screen.getByRole('tooltip', { name: 'High priority' })).toBeVisible()
  })

  it('renders label text when showLabel is true', () => {
    expect.assertions(1)
    render(<Priority priority="critical" showLabel />)

    expect(screen.getByText('Critical')).toBeInTheDocument()
  })

  it('does not show tooltip when label is visible', async () => {
    expect.assertions(2)
    render(<Priority priority="low" showLabel />)

    expect(screen.getByText('Low')).toBeInTheDocument()

    const container = screen.getByText('Low').closest('div')
    if (container) await userEvent.hover(container)
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
  })

  describe('priority variants', () => {
    it.each([
      ['low' as const, 'Low'],
      ['normal' as const, 'Normal'],
      ['high' as const, 'High'],
      ['critical' as const, 'Critical'],
    ])('renders %s priority with correct label', (priority, expectedLabel) => {
      expect.assertions(1)
      render(<Priority priority={priority} showLabel />)

      expect(screen.getByText(expectedLabel)).toBeInTheDocument()
    })
  })
})

// @vitest-environment happy-dom
import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Button } from './Button.tsx'

describe('Button', () => {
  it('renders button with children', () => {
    expect.assertions(1)
    render(<Button>Click Me</Button>)
    expect(screen.getByText('Click Me')).toBeInTheDocument()
  })

  it('calls onClick when clicked without confirmation', async () => {
    expect.assertions(1)
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Click Me</Button>)
    await userEvent.click(screen.getByText('Click Me'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('opens confirmation dialog when confirmation is true', async () => {
    expect.assertions(2)
    const handleClick = vi.fn()
    render(
      <Button confirmation={true} onClick={handleClick}>
        Delete
      </Button>,
    )
    expect(screen.queryByText('Are you sure?')).not.toBeInTheDocument()
    await userEvent.click(screen.getByText('Delete'))
    expect(screen.getByText('Are you sure?')).toBeInTheDocument()
  })

  it('opens confirmation dialog with custom title when confirmation is a string', async () => {
    expect.assertions(2)
    const handleClick = vi.fn()
    render(
      <Button confirmation="Delete this item?" onClick={handleClick}>
        Delete
      </Button>,
    )
    expect(screen.queryByText('Delete this item?')).not.toBeInTheDocument()
    await userEvent.click(screen.getByText('Delete'))
    expect(screen.getByText('Delete this item?')).toBeInTheDocument()
  })

  it('opens confirmation dialog with all custom options', async () => {
    expect.assertions(5)
    const handleClick = vi.fn()
    render(
      <Button
        confirmation={{
          title: 'Custom Title',
          description: 'Custom Description',
          confirmLabel: 'Yes',
          cancelLabel: 'No',
          destructive: false,
        }}
        onClick={handleClick}
      >
        Action
      </Button>,
    )
    await userEvent.click(screen.getByText('Action'))
    expect(screen.getByText('Custom Title')).toBeInTheDocument()
    expect(screen.getByText('Custom Description')).toBeInTheDocument()
    expect(screen.getByText('Yes')).toBeInTheDocument()
    expect(screen.getByText('No')).toBeInTheDocument()
    expect(handleClick).not.toHaveBeenCalled()
  })

  it('calls onClick when confirm button is clicked', async () => {
    expect.assertions(2)
    const handleClick = vi.fn()
    render(
      <Button confirmation={true} onClick={handleClick}>
        Delete
      </Button>,
    )
    await userEvent.click(screen.getByText('Delete'))
    expect(handleClick).not.toHaveBeenCalled()
    await userEvent.click(screen.getByText('Confirm'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('does not call onClick when cancel button is clicked', async () => {
    expect.assertions(2)
    const handleClick = vi.fn()
    render(
      <Button confirmation={true} onClick={handleClick}>
        Delete
      </Button>,
    )
    await userEvent.click(screen.getByText('Delete'))
    await userEvent.click(screen.getByText('Cancel'))
    expect(handleClick).not.toHaveBeenCalled()
    expect(screen.queryByText('Are you sure?')).not.toBeInTheDocument()
  })

  it('uses default values for confirmation object with partial config', async () => {
    expect.assertions(4)
    const handleClick = vi.fn()
    render(
      <Button confirmation={{ title: 'Custom Title' }} onClick={handleClick}>
        Delete
      </Button>,
    )
    await userEvent.click(screen.getByText('Delete'))
    expect(screen.getByText('Custom Title')).toBeInTheDocument()
    expect(screen.getByText('Confirm')).toBeInTheDocument()
    expect(screen.getByText('Cancel')).toBeInTheDocument()
    expect(handleClick).not.toHaveBeenCalled()
  })

  it('closes dialog when cancel is clicked', async () => {
    expect.assertions(3)
    const handleClick = vi.fn()
    render(
      <Button confirmation={true} onClick={handleClick}>
        Delete
      </Button>,
    )
    await userEvent.click(screen.getByText('Delete'))
    expect(screen.getByText('Are you sure?')).toBeInTheDocument()
    await userEvent.click(screen.getByText('Cancel'))
    expect(screen.queryByText('Are you sure?')).not.toBeInTheDocument()
    expect(handleClick).not.toHaveBeenCalled()
  })

  it('does not show dialog when confirmation is not provided', async () => {
    expect.assertions(2)
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Action</Button>)
    await userEvent.click(screen.getByText('Action'))
    expect(handleClick).toHaveBeenCalledTimes(1)
    expect(screen.queryByText('Are you sure?')).not.toBeInTheDocument()
  })

  it('shows tooltip on hover when tooltip prop is provided', async () => {
    expect.assertions(2)
    render(<Button tooltip="Button tooltip">Hover me</Button>)
    expect(screen.getByText('Hover me')).toBeInTheDocument()
    await userEvent.hover(screen.getByText('Hover me'))
    expect(
      screen.getByRole('tooltip', { name: 'Button tooltip' }),
    ).toBeInTheDocument()
  })

  it('does not show tooltip when tooltip prop is not provided', async () => {
    expect.assertions(1)
    render(<Button>No tooltip</Button>)
    await userEvent.hover(screen.getByText('No tooltip'))
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
  })
})

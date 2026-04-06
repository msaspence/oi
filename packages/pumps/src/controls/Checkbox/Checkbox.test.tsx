// @vitest-environment happy-dom
import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { ThemeProvider } from '@msaspence/client-context'

import { Checkbox } from './Checkbox.tsx'

function renderCheckbox(props = {}) {
  return render(
    <ThemeProvider theme="light">
      <Checkbox aria-label="Test checkbox" {...props} />
    </ThemeProvider>,
  )
}

describe('Checkbox', () => {
  it('renders checkbox unchecked by default', () => {
    expect.assertions(1)
    renderCheckbox()
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).not.toBeChecked()
  })

  it('renders checkbox with checked state', () => {
    expect.assertions(1)
    renderCheckbox({ checked: true })
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).toBeChecked()
  })

  it('renders checkbox with indeterminate state', () => {
    expect.assertions(1)
    renderCheckbox({ checked: 'indeterminate' })
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).toHaveAttribute('data-state', 'indeterminate')
  })

  it('toggles checked state when clicked', async () => {
    expect.assertions(2)
    renderCheckbox()
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).not.toBeChecked()
    await userEvent.click(checkbox)
    expect(checkbox).toBeChecked()
  })

  it('calls onCheckedChange when clicked', async () => {
    expect.assertions(2)
    const handleChange = vi.fn()
    renderCheckbox({ onCheckedChange: handleChange })
    const checkbox = screen.getByRole('checkbox')
    await userEvent.click(checkbox)
    expect(handleChange).toHaveBeenCalledTimes(1)
    expect(handleChange).toHaveBeenCalledWith(true)
  })

  it('calls onCheckedChange with false when unchecking', async () => {
    expect.assertions(2)
    const handleChange = vi.fn()
    renderCheckbox({ checked: true, onCheckedChange: handleChange })
    const checkbox = screen.getByRole('checkbox')
    await userEvent.click(checkbox)
    expect(handleChange).toHaveBeenCalledTimes(1)
    expect(handleChange).toHaveBeenCalledWith(false)
  })

  it('does not toggle when disabled', async () => {
    expect.assertions(2)
    const handleChange = vi.fn()
    renderCheckbox({ disabled: true, onCheckedChange: handleChange })
    const checkbox = screen.getByRole('checkbox')
    await userEvent.click(checkbox)
    expect(checkbox).not.toBeChecked()
    expect(handleChange).not.toHaveBeenCalled()
  })

  it('renders checkbox as disabled', () => {
    expect.assertions(1)
    renderCheckbox({ disabled: true })
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).toBeDisabled()
  })

  it('renders with custom className', () => {
    expect.assertions(1)
    renderCheckbox({ className: 'custom-class' })
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).toHaveClass('custom-class')
  })

  it('renders with aria-label', () => {
    expect.assertions(1)
    renderCheckbox({ 'aria-label': 'Accept terms' })
    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' })
    expect(checkbox).toBeInTheDocument()
  })

  it('renders with aria-invalid attribute', () => {
    expect.assertions(1)
    renderCheckbox({ 'aria-invalid': true })
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).toHaveAttribute('aria-invalid', 'true')
  })

  it('auto-focuses when autoFocus is true', () => {
    expect.assertions(1)
    renderCheckbox({ autoFocus: true })
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).toHaveFocus()
  })

  it('renders with required attribute', () => {
    expect.assertions(1)
    renderCheckbox({ required: true })
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).toBeRequired()
  })

  it('renders with value attribute', () => {
    expect.assertions(2)
    renderCheckbox({ value: true })
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).toHaveAttribute('value', 'on')
    expect(checkbox).toHaveAttribute('data-state', 'checked')
  })

  it('displays check icon when checked', () => {
    expect.assertions(1)
    renderCheckbox({ checked: true })
    const checkbox = screen.getByRole('checkbox')
    const checkIcon = checkbox.querySelector(
      '[data-slot="checkbox-indicator-icon-check"]',
    )
    expect(checkIcon).toBeInTheDocument()
  })

  it('displays minus icon when indeterminate', () => {
    expect.assertions(1)
    renderCheckbox({ checked: 'indeterminate' })
    const checkbox = screen.getByRole('checkbox')
    const minusIcon = checkbox.querySelector(
      '[data-slot="checkbox-indicator-icon-indeterminate"]',
    )
    expect(minusIcon).toBeInTheDocument()
  })

  it('can be controlled externally', async () => {
    expect.assertions(3)
    const handleChange = vi.fn()
    const { rerender } = render(
      <ThemeProvider theme="light">
        <Checkbox
          aria-label="Test checkbox"
          checked={false}
          onCheckedChange={handleChange}
        />
      </ThemeProvider>,
    )
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).not.toBeChecked()

    await userEvent.click(checkbox)
    expect(handleChange).toHaveBeenCalledWith(true)

    rerender(
      <ThemeProvider theme="light">
        <Checkbox
          aria-label="Test checkbox"
          checked={true}
          onCheckedChange={handleChange}
        />
      </ThemeProvider>,
    )
    expect(checkbox).toBeChecked()
  })
})

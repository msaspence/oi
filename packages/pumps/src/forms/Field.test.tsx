// @vitest-environment happy-dom
import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { ThemeProvider } from '@msaspence/client-context'

import { Field } from './Field.tsx'

// Some icons may not be present in the installed lucide-react build under the exact names used.
// Mock them here to avoid runtime JSX errors and keep the test focused on Field behavior.
vi.mock('lucide-react', () => ({
  CircleQuestionMarkIcon: (props: Record<string, unknown>) => (
    <svg aria-label="help" {...props} />
  ),
  XIcon: (props: Record<string, unknown>) => (
    <svg aria-label="close" {...props} />
  ),
  CircleIcon: (props: Record<string, unknown>) => (
    <svg aria-label="circle" {...props} />
  ),
}))

function renderField(props: React.ComponentProps<typeof Field>) {
  return render(
    <ThemeProvider theme="light">
      <Field {...props} />
    </ThemeProvider>,
  )
}

describe('Field', () => {
  it('does not render help icon when helpPopover is absent', () => {
    expect.assertions(1)
    renderField({ name: 'firstName', label: 'First Name' })

    expect(screen.queryByTestId('field-help-icon')).not.toBeInTheDocument()
  })

  it('renders help icon and shows popover content on click', async () => {
    expect.assertions(2)
    const helpText = 'This is helpful information'
    renderField({ name: 'email', label: 'Email', helpPopover: helpText })

    const helpIcon = screen.getByTestId('field-help-icon')
    expect(helpIcon).toBeVisible()

    await userEvent.click(helpIcon)
    expect(screen.getByText(helpText)).toBeVisible()
  })

  it('displays hint text when provided', () => {
    expect.assertions(1)
    const hintText = 'This is a helpful hint'
    renderField({ name: 'username', label: 'Username', hint: hintText })

    expect(screen.getByText(hintText)).toBeInTheDocument()
  })

  it('shows both hint and error when error is present', () => {
    expect.assertions(2)
    const hintText = 'This is a helpful hint'
    const errorMessage = 'This field is required'
    renderField({
      name: 'username',
      label: 'Username',
      hint: hintText,
      error: { type: 'required', message: errorMessage },
    })

    const hint = screen.getByText(hintText)
    const error = screen.getByText(errorMessage)

    expect(hint).toBeInTheDocument()
    expect(error).toBeInTheDocument()
  })

  it('auto-focuses radio field when autoFocus is true', () => {
    expect.assertions(1)
    const options = [
      { value: 'option1', label: 'Option 1' },
      { value: 'option2', label: 'Option 2' },
    ]
    renderField({
      name: 'radioField',
      label: 'Choose an option',
      type: 'radio',
      options,
      autoFocus: true,
    })

    const firstOption = screen.getByLabelText('Option 1')
    expect(firstOption).toHaveFocus()
  })
})

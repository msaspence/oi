// @vitest-environment happy-dom
import { fireEvent, render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { ThemeProvider } from '@msaspence/client-context'

import { ComboSelect } from './ComboSelect.tsx'

const options = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
]

function renderCombo(
  props: Partial<React.ComponentProps<typeof ComboSelect>> = {},
) {
  return render(
    <ThemeProvider theme="light">
      <ComboSelect options={options} {...props} />
    </ThemeProvider>,
  )
}

describe('ComboSelect', () => {
  it('renders with placeholder text when no value is selected', () => {
    expect.assertions(1)
    renderCombo({ placeholder: 'Select a fruit' })
    expect(screen.getByText('Select a fruit')).toBeVisible()
  })

  it('renders with the selected value label', () => {
    expect.assertions(1)
    renderCombo({ value: 'banana' })
    expect(screen.getByText('Banana')).toBeVisible()
  })

  it('opens dropdown when trigger is clicked', async () => {
    expect.assertions(2)
    renderCombo({ placeholder: 'Select a fruit' })
    const trigger = screen.getByText('Select a fruit')
    expect(
      screen.queryByPlaceholderText('Search options...'),
    ).not.toBeInTheDocument()
    fireEvent.click(trigger)
    expect(screen.getByPlaceholderText('Search options...')).toBeVisible()
  })

  it('selects an option when clicked', async () => {
    expect.assertions(2)
    const onChange = vi.fn()
    renderCombo({ onChange, placeholder: 'Select a fruit' })

    const trigger = screen.getByText('Select a fruit')
    fireEvent.click(trigger)

    expect(screen.getByText('Apple')).toBeVisible()

    fireEvent.click(screen.getByText('Apple'))
    expect(onChange).toHaveBeenCalledWith('apple')
  })

  it('clears selection when clear button is clicked', async () => {
    expect.assertions(2)
    const onChange = vi.fn()
    renderCombo({ value: 'banana', clearable: true, onChange })

    expect(screen.getByText('Banana')).toBeVisible()

    // The clear button is rendered as an SVG icon within the trigger
    const trigger = screen.getByRole('button')
    const clearIcon = trigger.querySelector('svg[class*="lucide-circle-x"]')
    if (clearIcon) {
      fireEvent.click(clearIcon)
    }

    expect(onChange).toHaveBeenCalledWith('')
  })

  it('opens dropdown and inserts character when typing a character key', async () => {
    expect.assertions(3)
    renderCombo({ placeholder: 'Select a fruit' })

    const trigger = screen.getByRole('button')
    trigger.focus()

    await userEvent.type(trigger, 'a')

    expect(screen.getByPlaceholderText('Search options...')).toBeVisible()

    const searchInput = screen.getByPlaceholderText(
      'Search options...',
    ) as HTMLInputElement
    expect(searchInput).toHaveValue('a')
    // Verify cursor is at the end, not selecting all text
    expect(searchInput.selectionStart).toBe(1)
  })

  it('does not open dropdown for modifier keys', () => {
    expect.assertions(1)
    renderCombo({ placeholder: 'Select a fruit' })

    const trigger = screen.getByRole('button')
    trigger.focus()

    // Press Ctrl+A
    fireEvent.keyUp(trigger, { key: 'a', code: 'KeyA', ctrlKey: true })

    expect(
      screen.queryByPlaceholderText('Search options...'),
    ).not.toBeInTheDocument()
  })

  it('opens dropdown with Tab key when no value is selected', async () => {
    expect.assertions(1)
    renderCombo({ placeholder: 'Select a fruit' })

    const trigger = screen.getByRole('button')
    trigger.focus()

    fireEvent.keyUp(trigger, { key: 'Tab', code: 'Tab' })

    expect(screen.getByPlaceholderText('Search options...')).toBeVisible()
  })

  it('opens dropdown with ArrowDown key', async () => {
    expect.assertions(1)
    renderCombo({ placeholder: 'Select a fruit' })

    const trigger = screen.getByRole('button')
    trigger.focus()

    fireEvent.keyUp(trigger, { key: 'ArrowDown', code: 'ArrowDown' })

    expect(screen.getByPlaceholderText('Search options...')).toBeVisible()
  })

  it('filters options when typing in search', async () => {
    expect.assertions(4)
    renderCombo({ placeholder: 'Select a fruit' })

    const trigger = screen.getByRole('button')
    fireEvent.click(trigger)

    expect(screen.getByText('Apple')).toBeVisible()

    const searchInput = screen.getByPlaceholderText('Search options...')
    fireEvent.change(searchInput, { target: { value: 'ban' } })

    expect(screen.getByText('Banana')).toBeVisible()

    expect(screen.queryByText('Apple')).not.toBeInTheDocument()
    expect(screen.queryByText('Cherry')).not.toBeInTheDocument()
  })

  it('shows empty message when no results found', async () => {
    expect.assertions(1)
    renderCombo({ placeholder: 'Select a fruit', searchEmpty: 'No matches' })

    const trigger = screen.getByRole('button')
    fireEvent.click(trigger)

    const searchInput = screen.getByPlaceholderText('Search options...')
    fireEvent.change(searchInput, { target: { value: 'xyz' } })

    expect(screen.getByText('No matches')).toBeVisible()
  })

  it('shows loading spinner when options are loading', async () => {
    expect.assertions(1)
    renderCombo({ optionsLoading: true })

    const trigger = screen.getByRole('button')
    fireEvent.click(trigger)

    // Loading spinner should be visible instead of empty message
    expect(screen.queryByText('No results found')).not.toBeInTheDocument()
  })
})

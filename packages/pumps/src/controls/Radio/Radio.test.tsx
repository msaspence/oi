// @vitest-environment happy-dom
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ThemeProvider } from '@msaspence/client-context'

import { RadioGroup } from './Radio.tsx'

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
]

function renderRadioGroup() {
  return render(
    <ThemeProvider theme="light">
      <RadioGroup options={options} />
    </ThemeProvider>,
  )
}

describe('Radio', () => {
  it('renders all radio options', () => {
    expect.assertions(3)
    renderRadioGroup()
    expect(screen.getByText('Option 1')).toBeVisible()
    expect(screen.getByText('Option 2')).toBeVisible()
    expect(screen.getByText('Option 3')).toBeVisible()
  })

  it('selects an option when clicked', () => {
    expect.assertions(2)
    renderRadioGroup()
    const option1 = screen.getByLabelText('Option 1')
    expect(option1).not.toBeChecked()
    fireEvent.click(option1)
    expect(option1).toBeChecked()
  })

  it('auto-focuses the first option when autoFocus is true', () => {
    expect.assertions(1)
    render(
      <ThemeProvider theme="light">
        <RadioGroup autoFocus options={options} />
      </ThemeProvider>,
    )
    const option1 = screen.getByLabelText('Option 1')
    expect(option1).toHaveFocus()
  })
})

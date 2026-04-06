// @vitest-environment happy-dom
import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import type { InputProps } from './Input.tsx'
import { Input } from './Input.tsx'

type ControlledInputProps = {
  initialValue?: string
  onValueChange?: (value: string) => void
} & Omit<InputProps, 'onChange' | 'value'>

function ControlledInput({
  initialValue = '',
  onValueChange,
  ...props
}: ControlledInputProps) {
  const [value, setValue] = useState(initialValue)

  function handleChange(next: string) {
    setValue(next)
    onValueChange?.(next)
  }

  return <Input {...props} onChange={handleChange} value={value} />
}

describe('Input', () => {
  it('renders prefix content when provided', () => {
    expect.assertions(1)
    render(<Input prefix="Prefix content" />)

    expect(screen.getByText('Prefix content')).toBeInTheDocument()
  })

  it('renders suffix content when provided', () => {
    expect.assertions(1)
    render(<Input suffix="Suffix content" />)

    expect(screen.getByText('Suffix content')).toBeInTheDocument()
  })

  it('renders tooltip when prefix includes tooltip content', async () => {
    expect.assertions(2)
    render(
      <Input
        prefix={
          {
            content: <>Prefix label</>,
            tooltip: 'Prefix tooltip',
          } as InputProps['prefix']
        }
      />,
    )

    const prefix = screen.getByText('Prefix label')
    expect(prefix).toBeInTheDocument()

    await userEvent.hover(prefix)
    expect(
      await screen.findByRole('tooltip', { name: 'Prefix tooltip' }),
    ).toBeVisible()
  })

  it('renders icon when icon prop is provided', () => {
    expect.assertions(1)
    render(<Input icon={<span data-testid="input-icon">icon</span>} />)

    expect(screen.getByTestId('input-icon')).toBeInTheDocument()
  })

  it('calls onChange with typed value in a controlled input', async () => {
    expect.assertions(2)
    const handleChange = vi.fn()
    render(
      <ControlledInput onValueChange={handleChange} placeholder="Type here" />,
    )

    const input = screen.getByPlaceholderText('Type here')
    await userEvent.type(input, 'hello')

    expect(handleChange).toHaveBeenLastCalledWith('hello')
    expect(input).toHaveValue('hello')
  })

  it('clears value when clear icon is clicked', async () => {
    expect.assertions(3)
    const handleChange = vi.fn()
    const { container } = render(
      <ControlledInput
        clearable={true}
        initialValue="clear me"
        onValueChange={handleChange}
      />,
    )

    const input = screen.getByDisplayValue('clear me')
    const clearIcon = container.querySelector('[data-slot="input"] + svg')
    expect(clearIcon).not.toBeNull()

    await userEvent.click(clearIcon as Element)

    expect(handleChange).toHaveBeenLastCalledWith('')
    expect(input).toHaveValue('')
  })
})

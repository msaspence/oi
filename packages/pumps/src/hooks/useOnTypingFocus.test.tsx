// @vitest-environment happy-dom
import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { useRef } from 'react'
import { describe, expect, it } from 'vitest'

import { useOnTypingFocus } from './useOnTypingFocus.ts'

function TestComponent() {
  const inputRef = useRef<HTMLInputElement | null>(null)
  useOnTypingFocus(inputRef)

  return (
    <div>
      <input
        data-testid="target-input"
        placeholder="Target input"
        ref={inputRef}
      />
    </div>
  )
}

function renderTestComponent() {
  const result = render(<TestComponent />)
  const input = screen.getByTestId('target-input') as HTMLInputElement
  return { ...result, input }
}

describe('useOnTypingFocus', () => {
  it.each([
    ['lowercase letter', 'a', 'a'],
    ['number', '3', '3'],
    ['uppercase letter (shift)', 'J', 'J'],
    ['special character ?', '?', '?'],
    ['special character /', '/', '/'],
    ['special character ]', ']', ']'],
    ['special character &', '&', '&'],
  ])(
    'focuses input and types character for %s',
    async (_description, keypress, expected) => {
      expect.assertions(2)
      const user = userEvent.setup()
      const { input } = renderTestComponent()

      input.blur()

      await user.keyboard(keypress)

      expect(input).toHaveFocus()
      expect(input).toHaveValue(expected)
    },
  )

  it('ignores keypress when Ctrl is held', async () => {
    expect.assertions(2)
    const user = userEvent.setup()
    const { input } = renderTestComponent()

    input.blur()

    await user.keyboard('{Control>}a{/Control}')

    expect(input).not.toHaveFocus()
    expect(input).toHaveValue('')
  })

  it('ignores keypress when Meta (Cmd) is held', async () => {
    expect.assertions(2)
    const user = userEvent.setup()
    const { input } = renderTestComponent()

    input.blur()

    await user.keyboard('{Meta>}a{/Meta}')

    expect(input).not.toHaveFocus()
    expect(input).toHaveValue('')
  })

  it('ignores keypress when another input element has focus', async () => {
    expect.assertions(3)
    const user = userEvent.setup()
    const { input, container } = renderTestComponent()

    const otherInput = document.createElement('input')
    otherInput.type = 'text'
    container.appendChild(otherInput)

    otherInput.focus()
    await user.keyboard('test')

    expect(otherInput).toHaveValue('test')
    expect(input).toHaveValue('')
    expect(input).not.toHaveFocus()
  })

  it('ignores non-printable keys like arrows', async () => {
    expect.assertions(2)
    const user = userEvent.setup()
    const { input } = renderTestComponent()

    input.blur()

    await user.keyboard('{ArrowDown}')

    expect(input).not.toHaveFocus()
    expect(input).toHaveValue('')
  })

  it('ignores function keys', async () => {
    expect.assertions(2)
    const user = userEvent.setup()
    const { input } = renderTestComponent()

    input.blur()

    await user.keyboard('{F1}')

    expect(input).not.toHaveFocus()
    expect(input).toHaveValue('')
  })

  it('appends to end of existing value', async () => {
    expect.assertions(2)
    const user = userEvent.setup()
    const { input } = renderTestComponent()

    input.value = 'existing'
    input.blur()

    await user.keyboard('!')

    expect(input).toHaveFocus()
    expect(input).toHaveValue('existing!')
  })
})

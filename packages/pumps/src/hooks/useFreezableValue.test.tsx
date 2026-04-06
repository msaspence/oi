import { render, screen } from '@testing-library/react'

import { useFreezableValue } from './useFreezableValue.ts'

type HarnessProps = {
  value: unknown
  frozen: boolean
  onValue?: (v: unknown) => void
}

function Harness(props: HarnessProps) {
  const value = useFreezableValue<unknown>(props.value, props.frozen)
  if (props.onValue) props.onValue(value)
  return (
    <div data-testid="out">
      {typeof value === 'object' ? JSON.stringify(value) : String(value)}
    </div>
  )
}

it('returns latest value when not frozen', () => {
  expect.assertions(2)
  const { rerender } = render(<Harness frozen={false} value="A" />)

  expect(screen.getByTestId('out').textContent).toBe('A')

  rerender(<Harness frozen={false} value="B" />)
  expect(screen.getByTestId('out').textContent).toBe('B')
})

it('keeps previous value while frozen and updates after unfreeze', () => {
  expect.assertions(4)
  const { rerender } = render(<Harness frozen={false} value="A" />)
  expect(screen.getByTestId('out').textContent).toBe('A')

  rerender(<Harness frozen={true} value="B" />)
  expect(screen.getByTestId('out').textContent).toBe('A')

  rerender(<Harness frozen={true} value="C" />)
  expect(screen.getByTestId('out').textContent).toBe('A')

  rerender(<Harness frozen={false} value="C" />)
  expect(screen.getByTestId('out').textContent).toBe('C')
})

it('initially frozen keeps initial value until unfrozen', () => {
  expect.assertions(3)
  const { rerender } = render(<Harness frozen={true} value={1} />)
  expect(screen.getByTestId('out').textContent).toBe('1')

  rerender(<Harness frozen={true} value={2} />)
  expect(screen.getByTestId('out').textContent).toBe('1')

  rerender(<Harness frozen={false} value={3} />)
  expect(screen.getByTestId('out').textContent).toBe('3')
})

it('returns the same reference for objects while frozen', () => {
  expect.assertions(4)
  let captured: unknown
  const onValue = (v: unknown) => {
    captured = v
  }

  const obj1 = { a: 1 }
  const { rerender } = render(
    <Harness frozen={false} onValue={onValue} value={obj1} />,
  )

  // When not frozen, the returned value is the latest value
  expect(captured).toBe(obj1)

  const prev = captured
  const obj2 = { a: 2 }

  // While frozen, the value should remain referentially equal to the last unfrozen value
  rerender(<Harness frozen={true} onValue={onValue} value={obj2} />)
  expect(captured).toBe(prev)

  // After unfreezing, the latest value should be returned
  rerender(<Harness frozen={false} onValue={onValue} value={obj2} />)
  expect(captured).toBe(obj2)

  // And the DOM reflects the latest value too
  expect(screen.getByTestId('out').textContent).toBe(JSON.stringify(obj2))
})

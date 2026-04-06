import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'

import { usePersistedState } from './usePersistedState.ts'

type HarnessProps<T> = {
  storageKey?: string
  defaultValue?: T
  newValueToSet?: T
}

function Harness<T>({
  storageKey,
  defaultValue,
  newValueToSet,
}: HarnessProps<T>) {
  const [value, setValue, remove] = usePersistedState<T>(
    storageKey,
    defaultValue,
  )

  return (
    <div>
      <div data-testid="value">
        {typeof value === 'object' ? JSON.stringify(value) : String(value)}
      </div>
      <button
        data-testid="set-btn"
        onClick={() => newValueToSet !== undefined && setValue(newValueToSet)}
      >
        Set
      </button>
      <button data-testid="remove-btn" onClick={() => remove()}>
        Remove
      </button>
    </div>
  )
}

describe('usePersistedState', () => {
  describe('with storage key', () => {
    it('uses persisted state', async () => {
      expect.assertions(5)
      localStorage.clear()
      const key = 'test-key'

      const { unmount } = render(
        <Harness
          defaultValue="initial"
          newValueToSet="updated"
          storageKey={key}
        />,
      )

      expect(screen.getByText('initial')).toBeVisible()

      await userEvent.click(screen.getByText('Set'))
      expect(screen.getByText('updated')).toBeVisible()

      expect(localStorage.getItem(key)).not.toBeNull()
      const value = localStorage.getItem(key)
      expect(value && JSON.parse(value)).toBe('updated')

      unmount()

      render(<Harness defaultValue="initial" storageKey={key} />)
      expect(screen.getByText('updated')).toBeVisible()
    })

    it('resets state when remove is called', async () => {
      expect.assertions(4)

      const { unmount } = render(
        <Harness
          defaultValue="initial"
          newValueToSet="temp"
          storageKey="key-remove"
        />,
      )

      await userEvent.click(screen.getByText('Remove'))
      expect(localStorage.getItem('key-remove')).toBeNull()
      unmount()

      render(
        <Harness
          defaultValue="initial"
          newValueToSet="updated"
          storageKey="key-remove"
        />,
      )
      expect(screen.getByText('initial')).toBeVisible()
      await userEvent.click(screen.getByText('Set'))
      expect(screen.getByText('updated')).toBeVisible()
      await userEvent.click(screen.getByText('Remove'))
      expect(screen.getByText('undefined')).toBeVisible()
    })

    it('does not share state between distinct unpersisted instances', async () => {
      expect.assertions(4)

      render(
        <>
          <div data-testid="wrapper-1">
            <Harness
              defaultValue="A"
              newValueToSet="ChangedA"
              storageKey={undefined}
            />
          </div>
          <div data-testid="wrapper-2">
            <Harness
              defaultValue="B"
              newValueToSet="ChangedB"
              storageKey={undefined}
            />
          </div>
        </>,
      )

      const btn1 = screen.getAllByTestId('set-btn')[0]
      const val1 = screen.getAllByTestId('value')[0]
      const val2 = screen.getAllByTestId('value')[1]

      expect(val1?.textContent).toBe('A')
      expect(val2?.textContent).toBe('B')
      if (btn1) await userEvent.click(btn1)
      expect(val1?.textContent).toBe('ChangedA')
      expect(val2?.textContent).toBe('B')
    })
  })

  describe('without storage key', () => {
    it('uses in memory state', async () => {
      expect.assertions(3)
      localStorage.clear()

      const { unmount } = render(
        <Harness defaultValue="initial" newValueToSet="updated" />,
      )

      expect(screen.getByTestId('value').textContent).toBe('initial')

      await userEvent.click(screen.getByText('Set'))
      expect(screen.getByTestId('value').textContent).toBe('updated')

      unmount()

      render(<Harness defaultValue="initial" />)
      expect(screen.getByTestId('value').textContent).toBe('initial')
    })
  })
})

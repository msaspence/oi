//
import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { CheckIcon } from 'lucide-react'
import { describe, expect, it } from 'vitest'

import { Tooltip } from './Tooltip.tsx'

describe('Tooltip', () => {
  it('renders trigger and shows tooltip on hover', async () => {
    expect.assertions(2)
    render(<Tooltip tooltip="Tooltip text">Hover me</Tooltip>)

    expect(screen.getByText('Hover me')).toBeInTheDocument()

    await userEvent.hover(screen.getByText('Hover me'))
    expect(screen.getByRole('tooltip', { name: 'Tooltip text' })).toBeVisible()
  })

  it('renders with icon in tooltip', async () => {
    expect.assertions(2)
    render(
      <Tooltip
        icon={<CheckIcon data-testid="check-icon" />}
        tooltip="Tooltip text"
      >
        Hover me
      </Tooltip>,
    )

    await userEvent.hover(screen.getByText('Hover me'))

    expect(screen.getByRole('tooltip', { name: 'Tooltip text' })).toBeVisible()
    expect(screen.getAllByTestId('check-icon')[0]).toBeInTheDocument()
  })

  it('returns only children when tooltip is falsy', async () => {
    expect.assertions(2)
    render(
      <Tooltip>
        <button>Click me</button>
      </Tooltip>,
    )

    expect(screen.getByText('Click me')).toBeInTheDocument()

    await userEvent.hover(screen.getByText('Click me'))
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
  })
})

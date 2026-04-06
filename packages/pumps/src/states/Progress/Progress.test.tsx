import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Progress } from './Progress.tsx'

describe('Progress', () => {
  it.each<[undefined | number, string]>([
    [undefined, '-100%'],
    [0, '-100%'],
    [0.25, '-75%'],
    [0.6, '-40%'],
    [1, '0%'],
  ])('positions indicator when value is %s', (value, expectedWidth) => {
    expect.assertions(1)
    const props = value === undefined ? {} : { value }
    render(<Progress {...props} />)

    const root = screen.getByRole('progressbar')
    const indicator = root.querySelector(
      '[data-slot="progress-indicator"]',
    ) as HTMLElement | null
    if (!indicator) throw new Error('Progress indicator not found')

    expect(indicator).toHaveStyle({ transform: `translateX(${expectedWidth})` })
  })

  it('renders the provided title', () => {
    expect.assertions(1)
    render(<Progress title="Upload status" value={0.4} />)

    expect(screen.getByText('Upload status')).toBeInTheDocument()
  })

  it('shows percentage text when showPercentage is true', () => {
    expect.assertions(1)
    render(<Progress showPercentage value={0.42} />)

    expect(screen.getByText('42%')).toBeInTheDocument()
  })

  it('omits percentage text when showPercentage is false', () => {
    expect.assertions(1)
    render(<Progress showPercentage={false} value={0.42} />)

    expect(screen.queryByText('42%')).not.toBeInTheDocument()
  })

  it('enables pulse animation attributes while in progress', () => {
    expect.assertions(2)
    render(<Progress value={0.5} />)

    const root = screen.getByRole('progressbar')
    const indicator = root.querySelector(
      '[data-slot="progress-indicator"]',
    ) as HTMLElement | null

    expect(root).toHaveAttribute('aria-busy', 'true')
    expect(indicator).toHaveAttribute('data-pulsing', 'true')
  })

  it('disables pulse animation and applies completion animation at 100 percent', () => {
    expect.assertions(2)
    render(<Progress value={1} />)

    const root = screen.getByRole('progressbar')
    const indicator = root.querySelector(
      '[data-slot="progress-indicator"]',
    ) as HTMLElement | null

    expect(root).toHaveAttribute('aria-busy', 'false')
    expect(indicator).toHaveAttribute('data-pulsing', 'false')
  })
})

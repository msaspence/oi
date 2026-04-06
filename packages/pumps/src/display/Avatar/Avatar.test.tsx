import { render, screen, waitFor } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import type { ComponentProps } from 'react'

import { Avatar } from './Avatar.tsx'

function renderAvatar(props: Partial<ComponentProps<typeof Avatar>> = {}) {
  const defaultProps: ComponentProps<typeof Avatar> = {
    alt: 'Jessica Drew',
    fallback: 'JD',
    src: undefined,
    ...props,
  }

  return render(<Avatar {...defaultProps} />)
}

describe('Avatar', () => {
  it('renders fallback when src is missing', () => {
    expect.assertions(1)

    renderAvatar({ src: undefined })

    expect(screen.getByText('JD')).toBeInTheDocument()
  })

  it('renders image element when src is provided', async () => {
    expect.assertions(2)

    const src = 'https://example.com/avatar.png'
    const { container } = renderAvatar({ src })

    await waitFor(async () => {
      const image = await container.querySelector('img')

      if (!image) throw new Error('Image not found')
    })
    const image = await container.querySelector('img')

    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute('src', src)
  })

  it('shows tooltip when tooltip text is provided', async () => {
    expect.assertions(2)

    const tooltipText = 'Jessica is online'
    renderAvatar({ tooltip: tooltipText, alt: 'Something different' })

    const fallback = screen.getByText('JD')
    expect(fallback).toBeInTheDocument()

    await userEvent.hover(fallback)

    expect(
      screen.getByRole('tooltip', { name: tooltipText }),
    ).toBeInTheDocument()
  })

  it('shows tooltip when alt text is provided', async () => {
    expect.assertions(2)

    const tooltipText = 'Jessica is online'
    renderAvatar({ alt: tooltipText })

    const fallback = screen.getByText('JD')
    expect(fallback).toBeInTheDocument()

    await userEvent.hover(fallback)

    expect(
      screen.getByRole('tooltip', { name: tooltipText }),
    ).toBeInTheDocument()
  })
})

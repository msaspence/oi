// @vitest-environment happy-dom
import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { ThemeProvider } from '@msaspence/client-context'
import { css } from '@msaspence/styled-system/css'

import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetDrawer,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './index.ts'

vi.mock('posthog-js')

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // Deprecated
    removeListener: vi.fn(), // Deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})

function renderSheet({
  defaultOpen = false,
  side = 'right' as const,
  onOpenChange,
}: {
  defaultOpen?: boolean
  side?: 'top' | 'right' | 'bottom' | 'left'
  onOpenChange?: (open: boolean) => void
} = {}) {
  return render(
    <ThemeProvider theme="light">
      <Sheet defaultOpen={defaultOpen} onOpenChange={onOpenChange} side={side}>
        <SheetTrigger>Open Sheet</SheetTrigger>
        <SheetDrawer>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Test Title</SheetTitle>
              <SheetDescription>Test description text</SheetDescription>
            </SheetHeader>
            <SheetBody>Test body content</SheetBody>
            <SheetFooter>
              <SheetClose>Close Sheet</SheetClose>
            </SheetFooter>
          </SheetContent>
        </SheetDrawer>
      </Sheet>
    </ThemeProvider>,
  )
}

describe('Sheet', () => {
  it('renders trigger button', () => {
    expect.assertions(1)
    renderSheet()

    expect(screen.getByText('Open Sheet')).toBeVisible()
  })

  it('hides content when closed', () => {
    expect.assertions(1)
    renderSheet()
    const drawer = screen
      .getByText('Test Title')
      .closest('[data-slot="SheetDrawer-content"]')
    expect(drawer).toHaveAttribute('data-state', 'closed')
  })

  it('shows content when defaultOpen is true', () => {
    expect.assertions(1)
    renderSheet({ defaultOpen: true })
    const drawer = screen
      .getByText('Test Title')
      .closest('[data-slot="SheetDrawer-content"]')
    expect(drawer).toHaveAttribute('data-state', 'open')
  })

  it('opens when trigger is clicked', async () => {
    expect.assertions(2)
    renderSheet()
    const drawer = screen
      .getByText('Test Title')
      .closest('[data-slot="SheetDrawer-content"]')
    expect(drawer).toHaveAttribute('data-state', 'closed')
    await userEvent.click(screen.getByText('Open Sheet'))
    expect(drawer).toHaveAttribute('data-state', 'open')
  })

  it('closes when SheetClose is clicked', async () => {
    expect.assertions(2)
    renderSheet({ defaultOpen: true })
    const drawer = screen
      .getByText('Test Title')
      .closest('[data-slot="SheetDrawer-content"]')
    expect(drawer).toHaveAttribute('data-state', 'open')
    await userEvent.click(screen.getByText('Close Sheet'))
    expect(drawer).toHaveAttribute('data-state', 'closed')
  })

  it('closes when X button is clicked', async () => {
    expect.assertions(2)
    renderSheet({ defaultOpen: true })
    const drawer = screen
      .getByText('Test Title')
      .closest('[data-slot="SheetDrawer-content"]')
    expect(drawer).toHaveAttribute('data-state', 'open')

    const closeButton = screen.getByRole('button', { name: 'Close' })
    await userEvent.click(closeButton)
    expect(drawer).toHaveAttribute('data-state', 'closed')
  })

  it('calls onOpenChange when opened', async () => {
    expect.assertions(3)
    const onOpenChange = vi.fn()
    renderSheet({ onOpenChange })
    const drawer = screen
      .getByText('Test Title')
      .closest('[data-slot="SheetDrawer-content"]')
    expect(drawer).toHaveAttribute('data-state', 'closed')
    await userEvent.click(screen.getByText('Open Sheet'))
    expect(drawer).toHaveAttribute('data-state', 'open')
    expect(onOpenChange).toHaveBeenCalledWith(true)
  })

  it('calls onOpenChange when closed', async () => {
    expect.assertions(1)
    const onOpenChange = vi.fn()
    renderSheet({ defaultOpen: true, onOpenChange })

    await userEvent.click(screen.getByText('Close Sheet'))

    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it.each(['right', 'left', 'top', 'bottom'] as const)(
    'renders with side="%s"',
    (side) => {
      expect.assertions(1)
      renderSheet({ defaultOpen: true, side })

      expect(screen.getByText('Test Title')).toBeVisible()
    },
  )
})

describe('SheetHeader', () => {
  it('renders with data-slot attribute', () => {
    expect.assertions(1)
    renderSheet({ defaultOpen: true })

    const header = screen
      .getByText('Test Title')
      .closest('[data-slot="sheet-header"]')
    expect(header).toBeInTheDocument()
  })

  it('applies custom className', () => {
    expect.assertions(1)
    render(
      <ThemeProvider theme="light">
        <Sheet defaultOpen>
          <SheetDrawer>
            {' '}
            <SheetContent>
              <SheetHeader className={css.raw({ padding: 2 })}>
                <SheetTitle>Title</SheetTitle>
                <SheetDescription>Desc</SheetDescription>
              </SheetHeader>
            </SheetContent>
          </SheetDrawer>
        </Sheet>
      </ThemeProvider>,
    )

    const header = screen
      .getByText('Title')
      .closest('[data-slot="sheet-header"]')
    expect(header).toHaveClass('p_2')
  })
})

describe('SheetTitle', () => {
  it('renders with data-slot attribute', () => {
    expect.assertions(1)
    renderSheet({ defaultOpen: true })

    expect(screen.getByText('Test Title')).toHaveAttribute(
      'data-slot',
      'SheetTitle-root',
    )
  })

  it('applies custom className', () => {
    expect.assertions(1)
    render(
      <ThemeProvider theme="light">
        <Sheet defaultOpen>
          <SheetDrawer>
            {' '}
            <SheetContent>
              <SheetHeader>
                <SheetTitle className="custom-title-class">
                  Custom Title
                </SheetTitle>
                <SheetDescription>Desc</SheetDescription>
              </SheetHeader>
            </SheetContent>
          </SheetDrawer>
        </Sheet>
      </ThemeProvider>,
    )

    expect(screen.getByText('Custom Title')).toHaveClass('custom-title-class')
  })
})

describe('SheetDescription', () => {
  it('renders with data-slot attribute', () => {
    expect.assertions(1)
    renderSheet({ defaultOpen: true })

    expect(screen.getByText('Test description text')).toHaveAttribute(
      'data-slot',
      'SheetDescription-root',
    )
  })
})

describe('SheetBody', () => {
  it('renders with data-slot attribute', () => {
    expect.assertions(1)
    renderSheet({ defaultOpen: true })

    expect(screen.getByText('Test body content')).toHaveAttribute(
      'data-slot',
      'SheetBody-root',
    )
  })

  it('applies custom className', () => {
    expect.assertions(1)
    render(
      <ThemeProvider theme="light">
        <Sheet defaultOpen>
          <SheetDrawer>
            {' '}
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Title</SheetTitle>
                <SheetDescription>Desc</SheetDescription>
              </SheetHeader>
              <SheetBody className={css.raw({ padding: 2 })}>
                Body content
              </SheetBody>
            </SheetContent>
          </SheetDrawer>
        </Sheet>
      </ThemeProvider>,
    )

    expect(screen.getByText('Body content')).toHaveClass('p_2')
  })
})

describe('SheetFooter', () => {
  it('renders with data-slot attribute', () => {
    expect.assertions(1)
    renderSheet({ defaultOpen: true })

    const footer = screen
      .getByText('Close Sheet')
      .closest('[data-slot="sheet-footer"]')
    expect(footer).toBeInTheDocument()
  })

  it('applies custom className', () => {
    expect.assertions(1)
    render(
      <ThemeProvider theme="light">
        <Sheet defaultOpen>
          <SheetDrawer>
            {' '}
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Title</SheetTitle>
                <SheetDescription>Desc</SheetDescription>
              </SheetHeader>
              <SheetFooter className="custom-footer-class">
                Footer content
              </SheetFooter>
            </SheetContent>
          </SheetDrawer>
        </Sheet>
      </ThemeProvider>,
    )

    const footer = screen.getByText('Footer content')
    expect(footer).toHaveClass('custom-footer-class')
  })
})

describe('SheetTrigger', () => {
  it('renders with data-slot attribute', () => {
    expect.assertions(1)
    renderSheet()

    expect(screen.getByText('Open Sheet')).toHaveAttribute(
      'data-slot',
      'sheet-trigger',
    )
  })
})

describe('SheetClose', () => {
  it('renders with data-slot attribute', () => {
    expect.assertions(1)
    renderSheet({ defaultOpen: true })

    expect(screen.getByText('Close Sheet')).toHaveAttribute(
      'data-slot',
      'sheet-close',
    )
  })
})

describe('SheetContent', () => {
  it('renders with data-slot attribute', () => {
    expect.assertions(1)
    renderSheet({ defaultOpen: true })

    const content = screen
      .getByText('Test Title')
      .closest('[data-slot="SheetContent-root"]')
    expect(content).toBeInTheDocument()
  })

  it('applies custom className', () => {
    expect.assertions(1)
    render(
      <ThemeProvider theme="light">
        <Sheet defaultOpen>
          <SheetDrawer>
            <SheetContent className="custom-content-class">
              <SheetHeader>
                <SheetTitle>Title</SheetTitle>
                <SheetDescription>Desc</SheetDescription>
              </SheetHeader>
              <SheetBody>Content</SheetBody>
            </SheetContent>
          </SheetDrawer>
        </Sheet>
      </ThemeProvider>,
    )

    const content = screen
      .getByText('Content')
      .closest('[data-slot="SheetContent-root"]')
    expect(content).toHaveClass('custom-content-class')
  })
})

describe('SheetOverlay', () => {
  it('renders with data-slot attribute when sheet is open', () => {
    expect.assertions(1)
    renderSheet({ defaultOpen: true })

    const overlay = document.querySelector('[data-slot="sheet-overlay"]')
    expect(overlay).toBeInTheDocument()
  })
})

describe('Controlled Sheet', () => {
  it('works with controlled open state', async () => {
    expect.assertions(3)
    function ControlledSheet() {
      const [open, setOpen] = useState(false)
      return (
        <ThemeProvider theme="light">
          <button onClick={() => setOpen(true)}>External Open</button>
          <Sheet onOpenChange={setOpen} open={open}>
            <SheetTrigger>Internal Open</SheetTrigger>
            <SheetDrawer>
              {' '}
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Controlled Title</SheetTitle>
                  <SheetDescription>Desc</SheetDescription>
                </SheetHeader>
              </SheetContent>
            </SheetDrawer>
          </Sheet>
        </ThemeProvider>
      )
    }

    render(<ControlledSheet />)
    const drawer = screen
      .getByText('Controlled Title')
      .closest('[data-slot="SheetDrawer-content"]')
    expect(drawer).toHaveAttribute('data-state', 'closed')

    await userEvent.click(screen.getByText('External Open'))

    expect(drawer).toHaveAttribute('data-state', 'open')

    await userEvent.click(screen.getByRole('button', { name: 'Close' }))

    expect(drawer).toHaveAttribute('data-state', 'closed')
  })
})

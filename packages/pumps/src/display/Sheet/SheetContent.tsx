import * as SheetPrimitive from '@radix-ui/react-dialog'
import { XIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function SheetContent({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cx(
        className,
        css({
          display: 'flex',
          height: '100%',
          flexDirection: 'column',
          paddingTop: 'env(safe-area-inset-top)',
          borderRadius: 0,
          backgroundColor: 'background',
          boxShadow: 'lg',
          lg: { border: '1px solid', borderColor: 'border' },
          sm: { borderRadius: 'lg' },
        }),
      )}
      data-slot="SheetContent-root"
    >
      <SheetPrimitive.Close className={sheetCloseButtonStyles}>
        <XIcon className={sheetCloseIconStyles} />
        <span className={sheetCloseSrOnlyStyles}>Close</span>
      </SheetPrimitive.Close>
      {children}
    </div>
  )
}
const sheetCloseIconStyles = css({ width: 4, height: 4 })

const sheetCloseSrOnlyStyles = css({ srOnly: true })

const sheetCloseButtonStyles = css({
  '&&': {
    position: 'absolute',
    top: 'calc(env(safe-area-inset-top) + var(--spacing-4))',
    right: 4,
    borderRadius: 'sm',
    color: 'foreground',
    cursor: 'pointer',
    opacity: 0.7,
    sm: { top: 'calc(env(safe-area-inset-top) + var(--spacing-4))', right: 6 },
    transition: 'opacity',
    _disabled: { pointerEvents: 'none' },
    _focus: { outline: 'none', ringOffset: '2px', ringWidth: '2px' },
    _focusVisible: {
      outline: 'none',
      ring: '2',
      ringColor: 'ring',
      ringOffset: '2px',
    },
    _hover: { opacity: 1 },
    _open: { backgroundColor: 'accent' },
  },
})

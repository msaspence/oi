import type * as SheetPrimitive from '@radix-ui/react-dialog'
import { animated } from '@react-spring/web'
import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

import { useSheetContext } from './Sheet.tsx'

const sheetOverlayStyles = css({
  position: 'fixed',
  zIndex: 50,
  backgroundColor: 'black/50',
  inset: 0,
  opacity: 0,
})

export function SheetOverlay({
  className,
  ...props
}: ComponentProps<typeof SheetPrimitive.Overlay>) {
  const {
    handleOpenChange,
    isOpen,
    isSideBySide,
    springs: { opacity },
  } = useSheetContext()

  if (isSideBySide || !isOpen) return null
  return (
    <animated.div
      className={cx(sheetOverlayStyles, className)}
      data-slot="sheet-overlay"
      style={{
        opacity: opacity.to((x) => {
          return 1 - x
        }),
      }}
      {...props}
      onClick={() => handleOpenChange(false)}
    />
  )
}

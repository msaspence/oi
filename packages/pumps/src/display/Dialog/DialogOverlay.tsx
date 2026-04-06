import * as DialogPrimitive from '@radix-ui/react-dialog'
import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function DialogOverlay({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      className={cx(
        css({
          position: 'fixed',
          zIndex: '50',
          backgroundColor: 'black/50',
          inset: '0',
          _closed: { '--animation-exit-opacity': 0, animationStyle: 'exit' },
          _open: { '--animation-enter-opacity': 0, animationStyle: 'enter' },
        }),
        className,
      )}
      data-slot="dialog-overlay"
      {...props}
    />
  )
}

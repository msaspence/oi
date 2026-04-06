import * as DialogPrimitive from '@radix-ui/react-dialog'
import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function DialogTitle({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      className={cx(
        css({ fontSize: 'lg', fontWeight: 'semibold', lineHeight: 'none' }),
        className,
      )}
      data-slot="dialog-title"
      {...props}
    />
  )
}

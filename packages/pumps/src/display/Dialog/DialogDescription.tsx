import * as DialogPrimitive from '@radix-ui/react-dialog'
import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function DialogDescription({
  className,
  children,
  ...props
}: ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      asChild
      className={cx(css({ fontSize: 'sm' }), className)}
      data-slot="dialog-description"
      {...props}
    >
      <div>{children}</div>
    </DialogPrimitive.Description>
  )
}

import * as SheetPrimitive from '@radix-ui/react-dialog'
import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

const sheetTitleStyles = css({
  color: 'foreground',
  fontSize: 'lg',
  fontWeight: 'semibold',
})

export function SheetTitle({
  className,
  ...props
}: ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      className={cx(sheetTitleStyles, className)}
      data-slot="SheetTitle-root"
      {...props}
    />
  )
}

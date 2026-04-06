import * as SheetPrimitive from '@radix-ui/react-dialog'
import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

const sheetDescriptionStyles = css({ fontSize: 'sm' })

export function SheetDescription({
  className,
  children,
  ...props
}: ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      asChild
      className={cx(sheetDescriptionStyles, className)}
      data-slot="SheetDescription-root"
      {...props}
    >
      <div>{children}</div>
    </SheetPrimitive.Description>
  )
}

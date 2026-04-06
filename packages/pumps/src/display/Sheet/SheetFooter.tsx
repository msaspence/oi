import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

const sheetFooterStyles = css({
  display: 'flex',
  flexDirection: 'column',
  margin: 4,
  marginTop: 'auto',
  gap: 2,
})

export function SheetFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cx(sheetFooterStyles, className)}
      data-slot="sheet-footer"
      {...props}
    />
  )
}

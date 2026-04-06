import type { ComponentProps } from 'react'

import { css } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

const sheetHeaderStyles = css.raw({
  display: 'flex',
  flexDirection: 'column',
  margin: 3,
  gap: 1.5,
  sm: { margin: 4 },
})

export function SheetHeader({
  className,
  ...props
}: Omit<ComponentProps<'div'>, 'className'> & {
  className?: SystemStyleObject
}) {
  return (
    <div
      className={css(sheetHeaderStyles, className)}
      data-slot="sheet-header"
      {...props}
    />
  )
}

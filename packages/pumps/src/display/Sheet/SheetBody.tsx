import type { ComponentProps } from 'react'

import { css } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

export function SheetBody({
  className,
  ...props
}: Omit<ComponentProps<'div'>, 'className'> & {
  className?: SystemStyleObject
}) {
  return (
    <div
      className={css(
        { flexGrow: 1, padding: 3, overflowY: 'auto', sm: { padding: 4 } },
        className,
      )}
      data-slot="SheetBody-root"
      {...props}
    />
  )
}

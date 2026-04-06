import { type ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function CardTitle({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cx(
        css({ fontWeight: 'semibold', lineHeight: 'none' }),
        className,
      )}
      data-slot="card-title"
      {...props}
    />
  )
}

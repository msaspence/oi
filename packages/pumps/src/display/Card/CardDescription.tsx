import { type ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function CardDescription({
  className,
  ...props
}: ComponentProps<'div'>) {
  return (
    <div
      className={cx(css({ fontSize: 'sm' }), className)}
      data-slot="card-description"
      {...props}
    />
  )
}

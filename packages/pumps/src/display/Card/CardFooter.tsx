import { type ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function CardFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cx(
        css({ display: 'flex', alignItems: 'center', gap: 2, paddingX: 4 }),
        className,
      )}
      data-slot="card-footer"
      {...props}
    />
  )
}

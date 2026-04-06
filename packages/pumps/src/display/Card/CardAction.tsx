import { type ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function CardAction({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cx(
        css({
          alignSelf: 'start',
          gridColumnStart: 2,
          gridRowEnd: 3,
          gridRowStart: 1,
          justifySelf: 'end',
        }),
        className,
      )}
      data-slot="card-action"
      {...props}
    />
  )
}

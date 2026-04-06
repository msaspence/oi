import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function DialogHeader({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cx(
        css({
          display: 'flex',
          flexDirection: 'column',
          paddingBottom: 4,
          gap: 2,
          textAlign: 'left',
        }),
        className,
      )}
      data-slot="dialog-header"
      {...props}
    />
  )
}

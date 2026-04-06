import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function InputGroupText({
  className,
  ...props
}: ComponentProps<'span'>) {
  return (
    <span
      className={cx(
        css({
          display: 'flex',
          alignItems: 'center',
          color: 'muted-foreground',
          fontSize: 'sm',

          gap: '2',
          '& svg': { pointerEvents: 'none' },
          '& svg:not([class*="size-"])': { width: '4', height: '4' },
        }),
        className,
      )}
      {...props}
    />
  )
}

import type { HTMLAttributes } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function MenuShortcut({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cx(
        css({
          marginLeft: 'auto',
          color: 'muted-foreground',
          fontSize: 'xs',
          letterSpacing: '0.05em',
          '[data-active] &, :active &': { color: 'primary-foreground' },
        }),
        className,
      )}
      data-slot="menu-shortcut"
      {...props}
    />
  )
}

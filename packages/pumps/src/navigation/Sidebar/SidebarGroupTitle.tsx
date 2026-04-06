import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function SidebarGroupTitle({
  className,
  ...props
}: ComponentProps<'div'>) {
  return (
    <div
      className={cx(
        css({
          color: 'muted-foreground',
          fontSize: 'xs',
          fontWeight: 600,
          letterSpacing: '0.05em',
          paddingX: 3,
          paddingY: 1,
          textTransform: 'uppercase',
        }),
        className,
      )}
      data-slot="sidebar-menu-label"
      {...props}
    />
  )
}

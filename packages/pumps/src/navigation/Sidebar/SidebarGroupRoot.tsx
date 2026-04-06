import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function SidebarGroupRoot({
  className,
  ...props
}: ComponentProps<'div'>) {
  return (
    <div
      className={cx(
        css({
          position: 'relative',
          display: 'flex',
          width: 'full',
          minWidth: 0,
          flexDirection: 'column',
          marginTop: 2,
          '&:first-of-type': { marginTop: 0 },
        }),
        className,
      )}
      data-sidebar="group"
      data-slot="sidebar-group"
      {...props}
    />
  )
}

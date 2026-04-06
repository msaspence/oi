import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function SidebarMenu({ className, ...props }: ComponentProps<'ul'>) {
  return (
    <ul
      className={cx(
        css({
          display: 'flex',
          width: 'full',
          minWidth: 0,
          flexDirection: 'column',
          paddingTop: 0,
          gap: 1,
        }),
        className,
      )}
      data-sidebar="menu"
      data-slot="sidebar-menu"
      {...props}
    />
  )
}

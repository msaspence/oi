import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function SidebarSubMenu({ className, ...props }: ComponentProps<'ul'>) {
  return (
    <ul
      className={cx(
        css({
          display: 'flex',
          minWidth: 0,
          flexDirection: 'column',
          borderColor: 'muted-foreground/50',
          borderLeft: '1px solid',
          marginLeft: 5,
          gap: 1,
          paddingX: 1.5,
          transform: 'translateX(1px)',
          '&:where([data-collapsible="icon"])': { display: 'none' },
        }),
        className,
      )}
      data-sidebar="menu-sub"
      data-slot="sidebar-menu-sub"
      {...props}
    />
  )
}

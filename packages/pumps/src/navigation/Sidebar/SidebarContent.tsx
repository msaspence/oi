import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function SidebarContent({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cx(
        css({
          display: 'flex',
          overflow: 'auto',
          minHeight: 0,
          flexDirection: 'column',
          flexGrow: 1,
          padding: 2,
          gap: 2,
          '&:where([data-collapsible="icon"])': { overflow: 'hidden' },
        }),
        className,
      )}
      data-sidebar="content"
      data-slot="sidebar-content"
      {...props}
    />
  )
}

import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function SidebarFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cx(
        css({
          display: 'flex',
          flexDirection: 'column',
          padding: 4,
          paddingTop: 2,
          gap: 2,
        }),
        className,
      )}
      data-sidebar="footer"
      data-slot="sidebar-footer"
      {...props}
    />
  )
}

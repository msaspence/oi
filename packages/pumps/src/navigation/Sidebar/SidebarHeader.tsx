import type { ComponentProps, ReactNode } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function SidebarHeader({
  className,
  title,
  icon,
  children,
  ...props
}: ComponentProps<'div'> & { title?: string; icon?: ReactNode }) {
  return (
    <div
      className={cx(
        css({ display: 'flex', flexDirection: 'column', padding: 2, gap: 2 }),
        className,
      )}
      data-sidebar="header"
      data-slot="sidebar-header"
      {...props}
    >
      {(title || icon) && (
        <div
          className={css({
            display: 'flex',
            alignItems: 'center',
            paddingTop: 2,
            fontSize: '2xl',
            fontWeight: 'bold',
            gap: 2,
            paddingX: 2,
            textStyle: 'appHeader',
          })}
          data-slot="application-sidebar-header"
        >
          {icon}
          <span>{title}</span>
        </div>
      )}
      {children}
    </div>
  )
}

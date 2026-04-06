import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function SidebarGroupContent({
  className,
  ...props
}: ComponentProps<'div'>) {
  return (
    <div
      className={cx(
        css({ width: 'full', flexGrow: 1, fontSize: 'sm' }),
        className,
      )}
      data-sidebar="group-content"
      data-slot="sidebar-group-content"
      {...props}
    />
  )
}

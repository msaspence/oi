import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function SidebarLayoutInset({
  className,
  ...props
}: ComponentProps<'main'>) {
  return (
    <main
      className={cx(
        css({
          position: 'relative',
          display: 'flex',
          width: 'full',
          maxWidth: '500px',
          flexDirection: 'column',
          flexGrow: 3,
          flexShrink: 2,
          backgroundColor: 'background',
        }),
        className,
      )}
      data-slot="SidebarLayoutInset"
      {...props}
    />
  )
}

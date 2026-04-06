'use client'

import type { ComponentProps } from 'react'

import { css, cva, cx } from '@msaspence/styled-system/css'

const sidebarStyles = cva({
  base: {
    display: 'block',
    minWidth: '200px',
    maxWidth: '300px',
    flexGrow: 2,
    flexShrink: 6,
  },
})
const containerStyles = cva({
  base: { sm: { width: 'full', minHeight: '100svh' } },
  variants: {
    sticky: {
      true: { position: 'sticky', top: 0 },
      false: { position: 'relative' },
    },
  },
})

export function SidebarLayoutSidebar({
  children,
  className,
  sticky,
  side = 'left',
  ...props
}: ComponentProps<'div'> & { sticky?: boolean; side?: 'left' | 'right' }) {
  return (
    <>
      <div
        className={sidebarStyles({ sticky })}
        data-side={side}
        data-slot="SidebarLayoutSidebar"
      >
        <div
          className={cx(containerStyles({ sticky }), className)}
          data-slot="SidebarLayoutSidebar-container"
          {...props}
        >
          {children}
        </div>
      </div>
      <div
        className={cx(
          css({
            maxWidth: 10,
            height: 0,
            flexBasis: 0,
            flexGrow: 5,
            flexShrink: 10,
          }),
        )}
        data-slot="SidebarLayoutSidebar-gap"
      />
    </>
  )
}

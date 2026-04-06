'use client'

import type { ComponentProps } from 'react'

import { cva, cx } from '@msaspence/styled-system/css'

const styles = cva({
  base: {
    display: 'flex',
    width: 'full',
    flexDirection: 'column',
    sm: { flexDirection: 'row' },
  },
  variants: {
    scroll: {
      columns: {
        minHeight: '100svh',
        '& [data-slot=SidebarLayoutInset]': {
          maxWidth: 'none',
          maxHeight: '100svh',
          overflowY: 'auto',
        },
        '& [data-slot=SidebarLayoutSidebar-container]': {
          height: '100svh',
          overflowY: 'auto',
        },
      },
      screen: {},
    },
  },
})
export function SidebarLayout({
  className,
  children,
  scrollColumns = false,
  ...props
}: ComponentProps<'div'> & { scrollColumns?: boolean }) {
  return (
    <div
      className={cx(
        styles({ scroll: scrollColumns ? 'columns' : 'screen' }),
        'group/sidebar-wrapper',
        className,
      )}
      data-slot="SidebarLayout"
      {...props}
    >
      {children}
    </div>
  )
}

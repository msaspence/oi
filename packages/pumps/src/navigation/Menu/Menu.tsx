'use client'

import type { ComponentProps, ReactNode } from 'react'

import { cva, cx } from '@msaspence/styled-system/css'

const menuStyles = cva({
  base: {
    minWidth: '12rem',
    border: '1px solid',
    borderColor: 'border',
    borderRadius: 'md',
    backgroundColor: 'background',
    paddingY: '2',
    shadow: 'md',
  },
})

export function Menu({
  'data-slot': dataSlot,
  'data-sidebar': dataSidebar,
  children,
  className,
  ...props
}: { children?: ReactNode; className?: string } & ComponentProps<'ul'> & {
    'data-slot'?: string
    'data-sidebar'?: string
  }) {
  return (
    <ul
      className={cx(menuStyles(), className)}
      data-sidebar={dataSidebar}
      data-slot={dataSlot ?? 'menu'}
      {...props}
    >
      {children}
    </ul>
  )
}

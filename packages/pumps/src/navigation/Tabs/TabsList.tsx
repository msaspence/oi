'use client'

import * as TabsPrimitive from '@radix-ui/react-tabs'
import { type ComponentProps } from 'react'

import { css, cva } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

const styles = cva({
  base: {
    display: 'inline-flex',
    width: 'fit-content',
    maxWidth: 'full',
    height: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'lg',
    background: 'muted',
    color: 'muted.foreground',
    gap: 1,
    paddingX: '5px',
    paddingY: 1,
  },
  variants: {
    variant: { default: {}, mobile: { width: 'full', height: 'auto' } },
  },
})
export function TabsList({
  className,
  variant = 'default',
  ...props
}: Omit<ComponentProps<typeof TabsPrimitive.List>, 'className'> & {
  className?: SystemStyleObject
  variant?: 'mobile' | 'default'
}) {
  return (
    <TabsPrimitive.List
      className={css(styles.raw({ variant }), className)}
      data-component="TabsList"
      data-slot="tabs-list"
      data-variant={variant}
      {...props}
    />
  )
}

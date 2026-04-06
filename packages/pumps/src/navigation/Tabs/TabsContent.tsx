'use client'

import * as TabsPrimitive from '@radix-ui/react-tabs'
import { type ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function TabsContent({
  className,
  ...props
}: ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      className={cx(css({ flex: 1, outline: 'none' }), className)}
      data-slot="tabs-content"
      tabIndex={-1}
      {...props}
    />
  )
}

'use client'

import * as TabsPrimitive from '@radix-ui/react-tabs'
import type { ReactNode } from 'react'
import { type ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function TabsTrigger({
  children,
  className,
  icon,
  ...props
}: ComponentProps<typeof TabsPrimitive.Trigger> & { icon?: ReactNode }) {
  return (
    <TabsPrimitive.Trigger
      className={cx(
        css({
          display: 'inline-flex',
          overflow: 'hidden',
          height: 'calc(100% - 2px)',
          flexGrow: 0,
          flexShrink: 1,
          alignItems: 'center',
          justifyContent: 'flex-start',
          border: '0',
          borderColor: 'transparent',
          borderRadius: 'md',
          color: 'foreground',
          cursor: 'pointer',
          fontSize: 'sm',
          fontWeight: 'medium',
          gap: 1.5,
          paddingX: 2,
          paddingY: 1,
          textOverflow: 'ellipsis',
          transition: 'color, box-shadow',
          whiteSpace: 'nowrap',
          _dark: {
            color: 'muted.foreground',
            '&[data-state="active"]': {
              borderColor: 'input',
              background: 'input/30',
              color: 'foreground',
            },
          },
          _disabled: { opacity: 0.5, pointerEvents: 'none' },
          _focusVisible: {
            borderColor: 'ring',
            outlineStyle: 'solid',
            ringColor: 'ring/50',
            ringWidth: '3px',
          },
          '[data-component="TabsList"][data-variant="mobile"] &': {
            minWidth: '50px',
            height: 'auto',
            flexDirection: 'column',
            flexGrow: 1,
            gap: 0.5,
            '& svg': {
              flexShrink: 0,
              pointerEvents: 'none',
              '&:not([class*="size-"])': { width: 6, height: 6 },
            },
          },
          '& svg': {
            flexShrink: 0,
            pointerEvents: 'none',
            '&:not([class*="size-"])': { width: 4, height: 4 },
          },
          '&[data-state="active"]': {
            background: 'background',
            boxShadow: 'sm',
          },
        }),
        className,
      )}
      data-slot="tabs-trigger"
      {...props}
    >
      {icon}
      <div
        className={css({
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        })}
      >
        {children}
      </div>
    </TabsPrimitive.Trigger>
  )
}

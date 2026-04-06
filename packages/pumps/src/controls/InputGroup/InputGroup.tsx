import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function InputGroup({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cx(
        css({
          position: 'relative',
          display: 'flex',
          overflow: 'hidden',
          width: 'full',
          minWidth: 0,
          height: 9,
          alignItems: 'center',
          border: '1px solid',
          borderColor: 'input',
          borderRadius: 'md',
          boxShadow: 'xs',
          outline: 'none',
          transition: 'all',
          _dark: { background: 'input/30' },

          // Variants based on alignment
          '&:has([data-align=block-end])': {
            height: 'auto',
            flexDirection: 'column',
          },
          '&:has([data-align=block-start])': {
            height: 'auto',
            flexDirection: 'column',
          },
          '&:has([data-align=inline-end]) > input': { paddingRight: 2.5 },
          '&:has([data-align=inline-start]) > input': { paddingLeft: 2.5 },

          // Textarea support
          '&:has(> textarea)': { height: 'auto' },

          // Error state
          '&:has([data-slot][aria-invalid=true])': {
            borderColor: 'destructive',
            ringColor: 'destructive/20',
            _dark: { ringColor: 'destructive/40' },
          },

          '&:has(:focus)': {
            borderColor: 'ring',
            ring: '3px',
            ringColor: 'ring/50',
          },
        }),
        'group/input-group',
        className,
      )}
      data-slot="input-group"
      role="group"
      {...props}
    />
  )
}

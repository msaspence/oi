import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export type MessageActionsProps = ComponentProps<'div'>

export function MessageActions({
  className,
  children,
  ...props
}: MessageActionsProps) {
  return (
    <div
      className={cx(
        css({
          display: 'flex',
          alignItems: 'center',
          marginLeft: 'auto',
          gap: 1,
        }),
        className,
      )}
      data-slot="MessageActions-root"
      {...props}
    >
      {children}
    </div>
  )
}

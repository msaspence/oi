import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export type MessageToolbarProps = ComponentProps<'div'>

export function MessageToolbar({
  className,
  children,
  ...props
}: MessageToolbarProps) {
  return (
    <div
      className={cx(
        css({
          display: 'flex',
          width: 'full',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: '-3',
          gap: 4,
        }),
        className,
      )}
      data-slot="MessageToolbar-root"
      {...props}
    >
      {children}
    </div>
  )
}

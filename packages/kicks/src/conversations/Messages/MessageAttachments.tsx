import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export type MessageAttachmentsProps = ComponentProps<'div'>

export function MessageAttachments({
  children,
  className,
  ...props
}: MessageAttachmentsProps) {
  if (!children) {
    return null
  }

  return (
    <div
      className={cx(
        css({
          display: 'flex',
          width: 'fit-content',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          marginBottom: 2,
          marginLeft: 'auto',
          gap: 2,
        }),
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

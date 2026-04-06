import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export type ConversationContentProps = ComponentProps<'div'>

export function ConversationContent({
  className,
  ...props
}: ConversationContentProps) {
  return (
    <div
      className={cx(
        css({
          display: 'flex',
          flexDirection: 'column',
          padding: 1,
          paddingTop: 0,
          gap: 8,
          '@media (min-width: 664px)': { padding: 4, paddingTop: 0 },
        }),
        className,
      )}
      {...props}
    />
  )
}

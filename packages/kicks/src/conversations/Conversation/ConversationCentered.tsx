import type { ReactNode } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export type ConversationCenteredProps = {
  className?: string
  children: ReactNode
}

export function ConversationCentered({
  className,
  children,
}: ConversationCenteredProps) {
  return (
    <div
      className={cx(
        css({
          display: 'flex',
          width: 'full',
          height: 'full',
          justifyContent: 'center',
        }),
        className,
      )}
    >
      <div
        className={css({
          width: 'full',
          maxWidth: '600px',
          flex: 1,
          paddingX: 2,
        })}
      >
        {children}
      </div>
    </div>
  )
}

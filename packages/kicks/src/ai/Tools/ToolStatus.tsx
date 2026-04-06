import type { ReactNode } from 'react'

import { css, cva, cx } from '@msaspence/styled-system/css'

import { ConversationLoading } from '../../conversations/index.ts'

const styles = cva({
  base: { marginTop: 0.5 },
  variants: {
    color: {
      default: {},
      success: { color: '{colors.green.600}' },
      error: { color: '{colors.red.600}' },
    },
  },
})

export function ToolStatus({
  color,
  children,
  className,
  icon,
  isLoading,
}: {
  color?: 'default' | 'success' | 'error'
  children: ReactNode
  className?: string
  icon?: ReactNode
  isLoading?: boolean
}) {
  return (
    <div
      className={cx(
        css({
          display: 'flex',
          alignItems: 'flex-start',
          marginTop: '-0.5',
          gap: 2,
        }),
        className,
      )}
    >
      <div className={styles({ color })}>
        {isLoading ? (
          <ConversationLoading className={css({ marginTop: 0.5 })} />
        ) : (
          <div className={css({ marginRight: 0, marginLeft: 1.5 })}>{icon}</div>
        )}
      </div>
      {children && (
        <div
          className={css({
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'flex-start',
            fontSize: 'lg',
            gap: 2,
          })}
        >
          {children}
        </div>
      )}
    </div>
  )
}

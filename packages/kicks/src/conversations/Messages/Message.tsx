import type { UIMessage } from 'ai'
import type { HTMLAttributes } from 'react'

import { cva, cx } from '@msaspence/styled-system/css'

const messageStyles = cva({
  base: {
    display: 'flex',
    width: 'full',
    maxWidth: '90%',
    flexDirection: 'column',
    gap: 4,
    marginY: 4,
    '@media (min-width: 500px)': { maxWidth: '80%' },
  },
  variants: {
    role: {
      assistant: {
        marginTop: 3,
        '@media (min-width: 500px)': {
          marginTop: 4,

          '& + [data-message-role="user"]': { marginTop: 6 },
        },
        '& + [data-message-role="user"]': { marginTop: 3 },
      },
      user: {
        justifyContent: 'flex-end',
        marginTop: 3,
        marginStart: 'auto',
        '@media (min-width: 500px)': {
          marginTop: 4,
          '& + [data-message-role="assistant"]': { marginTop: 6 },
        },
        '& + [data-message-role="assistant"]': { marginTop: 3 },
      },
    },
  },
  defaultVariants: { role: 'assistant' },
})

export type MessageProps = HTMLAttributes<HTMLDivElement> & {
  from?: UIMessage['role']
  placeholder?: boolean
}

export function Message({
  className,
  placeholder = false,
  from,
  ...props
}: MessageProps) {
  const roleVariant = from === 'user' ? 'user' : 'assistant'
  return (
    <div
      className={cx(messageStyles({ role: roleVariant }), className)}
      data-component={placeholder === false && 'Message'}
      data-message-role={from}
      data-slot="Message-root"
      {...props}
    />
  )
}

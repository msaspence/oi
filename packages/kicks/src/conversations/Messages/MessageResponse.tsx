import type { ComponentProps } from 'react'
import { memo } from 'react'

import { Markdown } from '@msaspence/pumps'

export type MessageResponseProps = ComponentProps<typeof Markdown>

function MessageResponseComponent({ ...props }: MessageResponseProps) {
  return <Markdown {...props} />
}

export const MessageResponse = memo(
  MessageResponseComponent,
  (prevProps, nextProps) => prevProps.children === nextProps.children,
)

MessageResponse.displayName = 'MessageResponse'

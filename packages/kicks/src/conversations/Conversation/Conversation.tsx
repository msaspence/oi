import { type ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

import { ScrollToBottomButton } from './ScrollToBottomButton.tsx'
import { useConversationScrolling } from './useConversationScrolling.tsx'

export type ConversationProps = ComponentProps<'div'> & {
  messageComponent?: string
}

export function Conversation({
  className,
  children,
  messageComponent = 'Message',
  ...props
}: ConversationProps) {
  const { scrollRef, paddingRef, scrollToBottom, isAtBottom } =
    useConversationScrolling(messageComponent)
  return (
    <>
      <div
        className={cx(
          css({
            position: 'relative',
            flexGrow: 1,
            paddingBottom: 2,
            marginBottom: '-2',
            overflowY: 'auto',
            touchAction: 'pan-y',
          }),
          className,
        )}
        data-component="Conversation"
        ref={scrollRef}
        role="log"
        {...props}
      >
        {children}
        <div ref={paddingRef} />
      </div>
      <ScrollToBottomButton isAtBottom={isAtBottom} onClick={scrollToBottom} />
    </>
  )
}

// const SWITCH_AXIS = { x: 'y', y: 'x' } as const
// function useLockScroll(axis: 'x' | 'y') {
//   return useDrag(
//     ({ event }) => {
//       console.log('PREVENT DEFAULT', event.type, event.currentTarget)
//       event.preventDefault()
//     },
//     { axis: SWITCH_AXIS[axis], pointer: { touch: true } },
//   )
// }

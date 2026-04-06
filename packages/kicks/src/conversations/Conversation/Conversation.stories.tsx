import type { Args, Meta, StoryContext } from '@storybook/react-vite'
import type { ReactNode } from 'react'
import { forwardRef, useState } from 'react'

import { Button } from '@msaspence/pumps'
import { StorybookExample } from '@msaspence/pumps/storybook'
import { css, cva } from '@msaspence/styled-system/css'

import { Conversation, ConversationContent } from './index.ts'

const meta = {
  component: Conversation,
  title: 'Conversations/Conversations',
  parameters: {
    docs: {
      description: {
        component:
          'A scrollable conversation container for displaying chat messages.',
      },
    },
  },
} satisfies Meta<typeof Conversation>

export default meta

export function Default(args: unknown, storyContext: StoryContext) {
  return (
    <StorybookExample storyContext={storyContext}>
      <ConversationWrapper>
        <Conversation>
          <ConversationContent>
            <MessageBubble sender="user">Hello!</MessageBubble>
            <MessageBubble sender="assistant">
              Hi there! How can I help you today?
            </MessageBubble>
            <MessageBubble sender="user">
              I have a question about this component.
            </MessageBubble>
            <MessageBubble sender="assistant">
              Sure, I&apos;d be happy to help! What would you like to know?
            </MessageBubble>
          </ConversationContent>
        </Conversation>
      </ConversationWrapper>
    </StorybookExample>
  )
}

export function ScrollBehavior(args: Args, storyContext: StoryContext) {
  const [messages, setMessages] = useState<
    { id: number; sender: 'user' | 'assistant'; text: string }[]
  >(
    Array.from({ length: 2 }, (_, i) => ({
      id: i + 1,
      sender: i % 2 === 0 ? 'user' : 'assistant',
      text: `Message ${i + 1}: This is a sample message to demonstrate the
                scrolling behavior.`,
    })),
  )

  return (
    <StorybookExample storyContext={storyContext}>
      <>
        <ConversationWrapper>
          <Conversation messageComponent={'MessageBubble'}>
            <ConversationContent>
              {messages.map((message) => (
                <MessageBubble key={message.id} sender={message.sender}>
                  {message.text}
                </MessageBubble>
              ))}
            </ConversationContent>
          </Conversation>
        </ConversationWrapper>
        <Button
          className={css({ marginTop: 4 })}
          onClick={() => {
            setMessages((existingMessages) => {
              return [
                ...existingMessages,
                {
                  id: existingMessages.length + 1,
                  sender:
                    existingMessages.length % 2 === 0 ? 'user' : 'assistant',
                  text: `Message ${existingMessages.length + 1}: New message added to the conversation. New message added to the conversation. New message added to the conversation. New message added to the conversation. New message added to the conversation.`,
                },
              ]
            })
          }}
          variant="solid"
        >
          Add Message
        </Button>
      </>
    </StorybookExample>
  )
}

export function Interactive(args: unknown, storyContext: StoryContext) {
  return <InteractiveExample storyContext={storyContext} />
}

function InteractiveExample({ storyContext }: { storyContext: StoryContext }) {
  const [messages, setMessages] = useState<
    { id: number; sender: 'user' | 'assistant'; text: string }[]
  >([{ id: 1, sender: 'assistant', text: 'Hello! How can I help you today?' }])

  function addMessage() {
    const newMessage: {
      id: number
      sender: 'user' | 'assistant'
      text: string
    } = {
      id: messages.length + 1,
      sender: messages.length % 2 === 0 ? 'user' : 'assistant',
      text: `Message ${messages.length + 1}`,
    }
    setMessages([...messages, newMessage])
  }

  return (
    <StorybookExample
      notes="Click the button below to add new messages to the conversation."
      storyContext={storyContext}
    >
      <ConversationWrapper>
        <Conversation>
          <ConversationContent>
            {messages.map((message) => (
              <MessageBubble key={message.id} sender={message.sender}>
                {message.text}
              </MessageBubble>
            ))}
          </ConversationContent>
        </Conversation>
        <div
          className={css({
            display: 'flex',
            padding: 4,
            borderColor: 'border',
            borderTop: '1px solid',
            gap: 2,
          })}
        >
          <Button onClick={addMessage} variant="solid">
            Add Message
          </Button>
        </div>
      </ConversationWrapper>
    </StorybookExample>
  )
}

function ConversationWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={css({
        display: 'flex',
        overflow: 'hidden',
        height: '50vh',
        flexDirection: 'column',
        border: '1px solid',
        borderColor: 'border',
        borderRadius: 'lg',
        backgroundColor: 'background',
      })}
    >
      {children}
    </div>
  )
}

const messageBubbleContainerStyles = cva({
  base: { display: 'flex', alignItems: 'flex-start', gap: 2 },
  variants: {
    isUser: {
      true: { flexDirection: 'row-reverse' },
      false: { flexDirection: 'row' },
    },
  },
})

const avatarStyles = cva({
  base: {
    display: 'flex',
    width: 8,
    height: 8,
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'full',
    fontSize: 'xs',
    fontWeight: 'medium',
  },
  variants: {
    isUser: {
      true: { backgroundColor: 'primary', color: 'primary-foreground' },
      false: { backgroundColor: 'muted', color: 'muted-foreground' },
    },
  },
})

const bubbleStyles = cva({
  base: { maxWidth: '75%', padding: 3, borderRadius: 'lg', fontSize: 'sm' },
  variants: {
    isUser: {
      true: { backgroundColor: 'primary', color: 'primary-foreground' },
      false: { backgroundColor: 'muted', color: 'foreground' },
    },
  },
})

const MessageBubble = forwardRef<
  HTMLDivElement,
  { sender: 'user' | 'assistant'; children: ReactNode }
>(
  (
    { sender, children }: { sender: 'user' | 'assistant'; children: ReactNode },
    ref,
  ) => {
    const isUser = sender === 'user'
    return (
      <div
        className={messageBubbleContainerStyles({ isUser })}
        data-component="MessageBubble"
        data-message-role={sender}
        ref={ref}
      >
        <div className={avatarStyles({ isUser })}>{sender[0]}</div>
        <div className={bubbleStyles({ isUser })}>{children}</div>
      </div>
    )
  },
)
MessageBubble.displayName = 'MessageBubble'

import type { Meta, StoryContext } from '@storybook/react-vite'
import { MailQuestionMark } from 'lucide-react'

import { StorybookExample } from '@msaspence/pumps/storybook'

import { ConversationEmptyState } from './ConversationEmptyState.tsx'

const meta = {
  component: ConversationEmptyState,
  title: 'Conversations/Empty State',
} satisfies Meta<typeof ConversationEmptyState>

export default meta

export function Default(args: unknown, storyContext: StoryContext) {
  return (
    <StorybookExample storyContext={storyContext}>
      <ConversationEmptyState
        description="Send a message to start chatting with our virtual colorist."
        icon
        title="Title"
      />
    </StorybookExample>
  )
}

export function CustomIcon(args: unknown, storyContext: StoryContext) {
  return (
    <StorybookExample storyContext={storyContext}>
      <ConversationEmptyState
        description="Send a message to talk to our support team."
        icon={<MailQuestionMark size={38} />}
        title="Support Assistant"
      />
    </StorybookExample>
  )
}

export function WithLabel(args: unknown, storyContext: StoryContext) {
  return (
    <StorybookExample storyContext={storyContext}>
      <ConversationEmptyState
        description="This is an experimental feature. Send a message to start chatting."
        icon
        releaseLabel="beta"
        title="Title"
      />
    </StorybookExample>
  )
}

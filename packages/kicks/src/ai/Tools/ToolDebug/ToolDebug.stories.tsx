import type { Args, Meta, StoryContext, StoryObj } from '@storybook/react-vite'
import type { ToolUIPart } from 'ai'

import { StorybookExample, StorybookVariants } from '@msaspence/pumps/storybook'

import { ToolDebug } from './ToolDebug.tsx'

const meta = {
  title: 'AI/Tool Debug',
  component: ToolDebug,
  tags: ['autodocs'],
  args: {
    part: {
      type: 'tool-translate',
      state: 'output-available',
      toolCallId: 'call_123',
      input: { text: 'Hello world', targetLanguage: 'French' },
      output: { translatedText: 'Bonjour le monde' },
    },
  },
} satisfies Meta<typeof ToolDebug>

export default meta

type Story = StoryObj<typeof meta>

function defaultRender(args: Args, storyContext: StoryContext) {
  return (
    <StorybookExample exampleWidth="640px" storyContext={storyContext}>
      <ToolDebug part={args.part} />
    </StorybookExample>
  )
}
export const Default: Story = {
  render: (args, storyContext) => (
    <StorybookExample exampleWidth="640px" storyContext={storyContext}>
      <ToolDebug {...args} />
    </StorybookExample>
  ),
}

export const ErrorState: Story = {
  args: {
    part: {
      type: 'tool-translate',
      state: 'output-error',
      toolCallId: 'call_123',
      input: { text: 'Hello world', targetLanguage: 'French' },
      errorText: 'The translation service is currently unavailable.',
    },
  },
  render: defaultRender,
}

export const PendingState: Story = {
  args: {
    part: {
      type: 'tool-translate',
      state: 'input-streaming',
      toolCallId: 'call_123',
      input: { text: 'Hello world', targetLanguage: 'French' },
    },
  },
  render: defaultRender,
}

export const States: Story = {
  render: () => (
    <StorybookVariants
      exampleWidth="640px"
      render={(state) => {
        return (
          <ToolDebug
            part={
              {
                type: 'tool-translate',
                state: state as ToolUIPart['state'],
                toolCallId: 'call_123',
                input: { text: 'Hello world', targetLanguage: 'French' },
                output:
                  state === 'output-available'
                    ? { translatedText: 'Bonjour le monde' }
                    : undefined,
                errorText:
                  state === 'output-error'
                    ? 'The translation service is currently unavailable.'
                    : undefined,
              } as ToolUIPart
            }
          />
        )
      }}
      variant="state"
      variants={{
        Pending: 'input-streaming',
        Running: 'input-available',
        Completed: 'output-available',
        Error: 'output-error',
      }}
    />
  ),
}

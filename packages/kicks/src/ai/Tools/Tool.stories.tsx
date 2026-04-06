import type { Meta, StoryContext, StoryObj } from '@storybook/react-vite'
import type { ToolUIPart } from 'ai'
import type { ComponentProps } from 'react'

import { StorybookExample, StorybookVariants } from '@msaspence/pumps/storybook'

import { Tool } from './Tool.tsx'

const meta = {
  title: 'AI/Tool',
  component: Tool,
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
} satisfies Meta<typeof Tool>

export default meta

type Story = StoryObj<typeof meta>

function defaultRender(
  args: ComponentProps<typeof Tool>,
  storyContext: StoryContext,
) {
  return (
    <StorybookExample exampleWidth="640px" storyContext={storyContext}>
      <Tool {...args} />
    </StorybookExample>
  )
}

export const Default: Story = { render: defaultRender }

export const Loading: Story = {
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

export const Success: Story = {
  args: {
    part: {
      type: 'tool-translate',
      state: 'output-available',
      toolCallId: 'call_123',
      input: { text: 'Hello world', targetLanguage: 'French' },
      output: { translatedText: 'Bonjour le monde' },
    },
  },
  render: defaultRender,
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

export const WithCustomLabels: Story = {
  args: {
    part: {
      type: 'tool-translate',
      state: 'output-available',
      toolCallId: 'call_123',
      input: { text: 'Hello world', targetLanguage: 'French' },
      output: { translatedText: 'Bonjour le monde' },
    },
    labels: {
      'input-streaming': 'Translating...',
      'input-available': 'Almost done...',
      'output-available': 'Translation complete!',
      'output-error': 'Translation failed.',
    },
  },
  render: ({ part, ...args }) => (
    <StorybookVariants
      render={(state) => (
        <Tool {...args} part={{ ...part, state } as ToolUIPart} />
      )}
      variant="state"
      variants={{
        'Input streaming': 'input-streaming',
        'Input available': 'input-available',
        'Output available': 'output-available',
        'Output error': 'output-error',
      }}
    />
  ),
}

export const WithCustomContent: Story = {
  args: {
    ChildComponent: () => <div>Custom content inside the Tool component.</div>,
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

export const CustomSuccessState: Story = {
  args: {
    part: {
      type: 'tool-translate',
      state: 'output-available',
      toolCallId: 'call_123',
      input: { text: 'Hello world', targetLanguage: 'French' },
      output: { translatedText: 'Bonjour le monde' },
    },
    SuccessComponent: () => (
      <div style={{ padding: '16px', color: 'green' }}>
        The translation was successful!
      </div>
    ),
  },
  render: defaultRender,
}

export const CustomErrorState: Story = {
  args: {
    part: {
      type: 'tool-translate',
      state: 'output-error',
      toolCallId: 'call_123',
      input: { text: 'Hello world', targetLanguage: 'French' },
      errorText: 'The translation service is currently unavailable.',
    },
    ErrorComponent: () => (
      <div style={{ padding: '16px', color: 'red' }}>
        Oops! Something went wrong with the translation.
      </div>
    ),
  },
  render: defaultRender,
}

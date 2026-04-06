import type { Args, Meta, StoryContext, StoryObj } from '@storybook/react-vite'
import type { ChatStatus } from 'ai'
import { useState } from 'react'

import { StorybookExample } from '@msaspence/pumps/storybook'

import {
  PromptDisclaimer,
  PromptInput,
  PromptInputBody,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from './index.ts'

const meta = {
  component: PromptInput,
  title: 'Prompt/Prompt',
  parameters: {
    docs: {
      description: {
        component:
          'A flexible chat prompt input component with support for file attachments, actions menu, speech input, and various states. Can be used standalone or with a provider for external state management.',
      },
    },
  },
} satisfies Meta<typeof PromptInput>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    onSubmit: ({ text }) => {
      console.log(text)
    },
  },
  render: (args, storyContext: StoryContext) => {
    return (
      <StorybookExample exampleWidth="600px" storyContext={storyContext}>
        <PromptInput onSubmit={(message) => console.log(message)}>
          <PromptInputBody>
            <PromptInputTextarea placeholder="What would you like to know?" />
          </PromptInputBody>
          <PromptInputFooter>
            <PromptInputSubmit />
          </PromptInputFooter>
        </PromptInput>
      </StorybookExample>
    )
  },
}

export const SubmitStates: Story = {
  args: {
    onSubmit: ({ text }: { text: string }) => {
      console.log(text)
    },
  },
  render: (_: Args, storyContext: StoryContext) => {
    return <SubmitStatesExample storyContext={storyContext} />
  },
}

function SubmitStatesExample({ storyContext }: { storyContext: StoryContext }) {
  const [status, setStatus] = useState<ChatStatus>('ready')

  function handleSubmit() {
    setStatus('submitted')
    setTimeout(() => setStatus('streaming'), 1000)
    setTimeout(() => setStatus('ready'), 3000)
  }

  return (
    <StorybookExample
      code={`function SubmitStatesExample() {
  const [status, setStatus] = useState<ChatStatus>('ready')

  function handleSubmit() {
    setStatus('submitted')
    setTimeout(() => setStatus('streaming'), 1000)
    setTimeout(() => setStatus('ready'), 3000)
  }

  return (
    <PromptInput onSubmit={handleSubmit}>
      <PromptInputBody>
        <PromptInputTextarea placeholder="Try submitting..." />
      </PromptInputBody>
      <PromptInputFooter>
        <PromptInputTools />
        <PromptInputSubmit status={status} />
      </PromptInputFooter>
    </PromptInput>
  )
}`}
      exampleWidth="600px"
      notes="Submit button changes icon based on chat status: awaiting_message, submitted, streaming, or error."
      storyContext={storyContext}
    >
      <PromptInput onSubmit={handleSubmit}>
        <PromptInputBody>
          <PromptInputTextarea placeholder="Try submitting..." />
        </PromptInputBody>
        <PromptInputFooter>
          <PromptInputSubmit status={status} />
        </PromptInputFooter>
      </PromptInput>
    </StorybookExample>
  )
}

export const WithDisclaimer: Story = {
  args: {
    onSubmit: ({ text }) => {
      console.log(text)
    },
  },
  render: (args, storyContext: StoryContext) => {
    return (
      <StorybookExample exampleWidth="600px" storyContext={storyContext}>
        <div>
          <PromptInput onSubmit={(message) => console.log(message)}>
            <PromptInputBody>
              <PromptInputTextarea placeholder="What would you like to know?" />
            </PromptInputBody>
            <PromptInputFooter>
              <PromptInputSubmit />
            </PromptInputFooter>
          </PromptInput>
          <PromptDisclaimer />
        </div>
      </StorybookExample>
    )
  },
}

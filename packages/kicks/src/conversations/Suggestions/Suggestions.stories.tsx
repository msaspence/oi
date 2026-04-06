import type { Meta, StoryObj } from '@storybook/react-vite'

import { StorybookExample } from '@msaspence/pumps/storybook'

import { Suggestion } from './Suggestion.tsx'
import { Suggestions } from './Suggestions.tsx'

const meta = {
  component: Suggestions,
  title: 'Conversations/Suggestions',
} satisfies Meta<typeof Suggestions>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <Suggestions {...args}>
        <Suggestion suggestion="How do I reset my password?" />
        <Suggestion suggestion="What are your business hours?" />
        <Suggestion suggestion="How can I contact support?" />
      </Suggestions>
    </StorybookExample>
  ),
}

export const WithCustomContent: Story = {
  render: (args, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <Suggestions {...args}>
        <Suggestion suggestion="custom-1">Get started with basics</Suggestion>
        <Suggestion suggestion="custom-2">Advanced features</Suggestion>
        <Suggestion suggestion="custom-3">Troubleshooting tips</Suggestion>
      </Suggestions>
    </StorybookExample>
  ),
}

export const ManySuggestions: Story = {
  render: (args, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <Suggestions {...args}>
        <Suggestion suggestion="What is your return policy?" />
        <Suggestion suggestion="How do I track my order?" />
        <Suggestion suggestion="Can I change my shipping address?" />
        <Suggestion suggestion="What payment methods do you accept?" />
        <Suggestion suggestion="How do I create an account?" />
        <Suggestion suggestion="Where can I find my order history?" />
        <Suggestion suggestion="How do I apply a discount code?" />
      </Suggestions>
    </StorybookExample>
  ),
}

export const WithClickHandler: Story = {
  render: (args, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <Suggestions {...args}>
        <Suggestion
          onClick={(suggestion) => {
            alert(`Clicked: ${suggestion}`)
          }}
          suggestion="Click me!"
        />
        <Suggestion
          onClick={(suggestion) => {
            alert(`Clicked: ${suggestion}`)
          }}
          suggestion="Different suggestion value"
        >
          Different suggestion to children
        </Suggestion>
      </Suggestions>
    </StorybookExample>
  ),
}

export const VerticalLayout: Story = {
  args: { orientation: 'vertical' },
  render: (args, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <Suggestions {...args}>
        <Suggestion suggestion="What is your return policy?" />
        <Suggestion suggestion="How do I track my order?" />
        <Suggestion suggestion="Can I change my shipping address?" />
        <Suggestion suggestion="What payment methods do you accept?" />
        <Suggestion suggestion="How do I create an account?" />
        <Suggestion suggestion="Where can I find my order history?" />
        <Suggestion suggestion="How do I apply a discount code?" />
      </Suggestions>
    </StorybookExample>
  ),
}

import type { Meta, StoryObj } from '@storybook/react-vite'

import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { JsxCode } from './JsxCode.tsx'

const meta = {
  component: JsxCode,
  title: 'Debug/JsxCode',
  tags: ['autodocs'],
} satisfies Meta<typeof JsxCode>

export default meta

type Story = StoryObj<typeof meta>

export const WithJsxElement: Story = {
  args: {
    children: (
      <button
        disabled={false}
        onClick={() => {
          const x = 10
          const y = 20
          const sum = x + y
          console.log('Sum:', sum)
        }}
      >
        Click me2
      </button>
    ),
  },
  render: (args, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <JsxCode {...args} />
    </StorybookExample>
  ),
}

export const WithString: Story = {
  args: { children: 'const greeting = "Hello, World!"' },
  render: (args, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <JsxCode {...args} />
    </StorybookExample>
  ),
}

export const WithNestedElements: Story = {
  args: {
    children: (
      <div className="container">
        <h1>Title</h1>
        <p>Some paragraph text</p>
        <ul>
          <li>Item 1</li>
          <li>Item 2</li>
        </ul>
      </div>
    ),
  },
  render: (args, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <JsxCode {...args} />
    </StorybookExample>
  ),
}

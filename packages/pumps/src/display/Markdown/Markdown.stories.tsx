import type { Meta, StoryObj } from '@storybook/react'

import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { Markdown } from './Markdown.tsx'

const meta = { component: Markdown } satisfies Meta<typeof Markdown>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <Markdown {...args}>
          {`# Hello World

This is some **bold** text and some *italic* text.
`}
        </Markdown>
      </StorybookExample>
    )
  },
}

export const Complex: Story = {
  render: (args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <Markdown {...args}>
          {`# Heading 1
## Heading 2
### Heading 3

- List item 1
- List item 2
  - Nested item

1. Ordered item 1
2. Ordered item 2

\`\`\`typescript
const x = 1;
function test() {
  return x;
}
\`\`\`

> Blockquote
`}
        </Markdown>
      </StorybookExample>
    )
  },
}

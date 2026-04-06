import type { Meta, StoryObj } from '@storybook/react-vite'

import { css } from '@msaspence/styled-system/css'

import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { StorybookVariants } from '../../storybook/StorybookVariants.tsx'
import { InvertTheme } from '../../theming/InvertTheme.tsx'
import { Code } from './Code.tsx'

const meta = {
  component: Code,
  title: 'Debug/Code',
  tags: ['autodocs'],
} satisfies Meta<typeof Code>

export default meta

type Story = StoryObj<typeof meta>

const sampleCode = `function greet(name: string) {
  return \`Hello, \${name}!\`;
}`

export const Default: Story = {
  args: { children: sampleCode },
  render: (args, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <>
        <Code {...args} />
        <InvertTheme className={css({ padding: 4 })}>
          <Code {...args} />
        </InvertTheme>
      </>
    </StorybookExample>
  ),
}

export const Inline: Story = {
  args: { children: 'const x = 42', variant: 'inline' },
  render: (args, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <p>
        Here is some inline code: <Code {...args} /> within a paragraph.
      </p>
    </StorybookExample>
  ),
}

const variantLabels = { Block: 'block', Inline: 'inline' } as const

export function Variants() {
  return (
    <StorybookVariants
      render={(variant) => <Code variant={variant}>const example = true</Code>}
      variant="variant"
      variants={variantLabels}
    />
  )
}

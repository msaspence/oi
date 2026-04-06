import type { StoryContext } from '@storybook/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { StorybookVariants } from '../../storybook/StorybookVariants.tsx'
import { Priority } from './Priority.tsx'

const meta = {
  component: Priority,
  title: 'States/Priority',
  tags: ['autodocs'],
} satisfies Meta<typeof Priority>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { priority: 'normal', showLabel: false },
  render: (args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <Priority {...args} />
      </StorybookExample>
    )
  },
  argTypes: {
    priority: {
      control: 'select',
      options: ['low', 'normal', 'high', 'critical'],
    },
    showLabel: { control: 'boolean' },
  },
}

const priorityVariants = {
  Low: 'low',
  Normal: 'normal',
  High: 'high',
  Critical: 'critical',
} as const

export function Levels() {
  return (
    <StorybookVariants
      render={(priority) => <Priority priority={priority} />}
      variant="priority"
      variants={priorityVariants}
    />
  )
}

const sizeVariants = {
  'Extra Small': 'xs',
  Small: 'sm',
  Medium: 'md',
  Large: 'lg',
} as const

export function Sizes() {
  return (
    <StorybookVariants
      render={(size) => <Priority priority="normal" showLabel size={size} />}
      variant="size"
      variants={sizeVariants}
    />
  )
}

export function WithLabels(args: unknown, storyContext: StoryContext) {
  return (
    <StorybookExample storyContext={storyContext}>
      <div>
        <div>
          <Priority priority="low" showLabel />
        </div>
        <div>
          <Priority priority="normal" showLabel />
        </div>
        <div>
          <Priority priority="high" showLabel />
        </div>
        <div>
          <Priority priority="critical" showLabel />
        </div>
      </div>
    </StorybookExample>
  )
}

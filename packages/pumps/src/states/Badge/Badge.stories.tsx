import type { Meta, StoryObj } from '@storybook/react-vite'

import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { StorybookVariants } from '../../storybook/StorybookVariants.tsx'
import { Badge } from './Badge.tsx'

const meta = {
  component: Badge,
  title: 'States/Badge',
  tags: ['autodocs'],
} satisfies Meta<typeof Badge>

export default meta

type Story = StoryObj<typeof meta>

const baseArgs = { children: 'New label' }

export const Default: Story = {
  args: baseArgs,
  render: (args, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <Badge {...args} />
    </StorybookExample>
  ),
}

export const Invalid: Story = {
  args: { ...baseArgs, 'aria-invalid': true },
  render: (args, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <Badge {...args} />
    </StorybookExample>
  ),
}

const variantLabels = {
  Default: 'default',
  Secondary: 'secondary',
  Destructive: 'destructive',
  Outline: 'outline',
} as const

export function Variants() {
  return (
    <StorybookVariants
      render={(variant, label) => <Badge variant={variant}>{label}</Badge>}
      variant="variant"
      variants={variantLabels}
    />
  )
}

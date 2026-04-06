import type { Meta, StoryObj } from '@storybook/react-vite'

import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { StorybookVariants } from '../../storybook/StorybookVariants.tsx'
import { LoadingSpinner } from './LoadingSpinner.tsx'

const meta = {
  title: 'States/Loading Spinner',
  component: LoadingSpinner,
  tags: ['autodocs'],
  args: { show: true },
} satisfies Meta<typeof LoadingSpinner>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args, storyContext) => (
    <StorybookExample exampleWidth="400px" storyContext={storyContext}>
      <LoadingSpinner {...args} />
    </StorybookExample>
  ),
}

export const WithMessage: Story = {
  render: (args, storyContext) => (
    <StorybookExample exampleWidth="400px" storyContext={storyContext}>
      <LoadingSpinner {...args}>Syncing data…</LoadingSpinner>
    </StorybookExample>
  ),
}

export const Hidden: Story = {
  args: { show: false },
  render: (args, storyContext) => (
    <StorybookExample exampleWidth="400px" storyContext={storyContext}>
      <LoadingSpinner {...args}>
        Spinner hidden but markup remains for assistive tech
      </LoadingSpinner>
    </StorybookExample>
  ),
}

const sizeVariants = {
  'Extra small': 'xs',
  Small: 'sm',
  'Medium (default)': 'md',
  Large: 'lg',
} as const

export function SizeVariants() {
  return (
    <StorybookVariants
      render={(size, label) => (
        <LoadingSpinner size={size}>{label}</LoadingSpinner>
      )}
      variant="size"
      variants={sizeVariants}
    />
  )
}

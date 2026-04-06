import type { Meta, StoryObj } from '@storybook/react-vite'

import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { StorybookVariants } from '../../storybook/StorybookVariants.tsx'
import { Avatar } from './Avatar.tsx'

const exampleImageSrc =
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?crop=faces&fit=crop&w=160&h=160'

const meta = {
  title: 'Display/Avatar',
  component: Avatar,
  parameters: {},
  tags: ['autodocs'],
  argTypes: {
    alt: { control: 'text' },
    fallback: { control: 'text' },
    src: { control: 'text' },
    tooltip: { control: 'text' },
  },
} satisfies Meta<typeof Avatar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    alt: 'Esther Howard',
    fallback: 'EH',
    src: exampleImageSrc,
    tooltip: 'Esther Howard',
  },
  render: (args, storyContext) => (
    <StorybookExample exampleWidth="120px" storyContext={storyContext}>
      <Avatar {...args} />
    </StorybookExample>
  ),
}

export const WithoutImage: Story = {
  args: { alt: 'Devon Lane', fallback: 'DL', src: '', tooltip: 'Devon Lane' },
  render: (args, storyContext) => (
    <StorybookExample exampleWidth="120px" storyContext={storyContext}>
      <Avatar {...args} />
    </StorybookExample>
  ),
}

export const WithTooltip: Story = {
  args: {
    alt: 'Courtney Henry',
    fallback: 'CH',
    src: exampleImageSrc,
    tooltip: 'Courtney is viewing this page',
  },
  render: (args, storyContext) => (
    <StorybookExample exampleWidth="120px" storyContext={storyContext}>
      <Avatar {...args} />
    </StorybookExample>
  ),
}

export function SizeVariants() {
  return (
    <StorybookVariants
      exampleWidth="200px"
      render={(size) => (
        <Avatar
          alt={`${size} avatar`}
          fallback="JD"
          size={size}
          src={exampleImageSrc}
          tooltip={`${size} size avatar`}
        />
      )}
      variant="size"
      variants={{
        'Extra small': 'xs',
        'Small (default)': 'sm',
        Medium: 'md',
        Large: 'lg',
      }}
    />
  )
}

import type { Meta, StoryObj } from '@storybook/react'

import { Tag } from './Tag.tsx'

const meta: Meta<typeof Tag> = {
  title: 'Display/Tag',
  component: Tag,
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: [
        'default',
        'ghost',
        'secondary',
        'destructive',
        'constructive',
        'link',
        'hint',
      ],
    },
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg'] },
  },
}
export default meta

type Story = StoryObj<typeof Tag>

export const Default: Story = { args: { children: 'Default Tag' } }

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <Tag variant="solid">Solid</Tag>
      <Tag variant="ghost">Ghost</Tag>
      <Tag color="stone" variant="outline">
        Outline
      </Tag>
      <Tag color="red" variant="solid">
        Danger
      </Tag>
      <Tag color="green" variant="solid">
        Success
      </Tag>
      <Tag variant="link">Link</Tag>
      <Tag variant="hint">Hint</Tag>
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <Tag size="xs">XSmall</Tag>
      <Tag size="sm">Small</Tag>
      <Tag size="md">Medium</Tag>
      <Tag size="lg">Large</Tag>
    </div>
  ),
}

export const Removable: Story = {
  args: { children: 'Removable Tag', removable: true },
}

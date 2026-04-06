import type { Meta, StoryObj } from '@storybook/react-vite'

import { css } from '@msaspence/styled-system/css'

import { Separator } from './Separator.tsx'

const meta = { component: Separator } satisfies Meta<typeof Separator>

export default meta
type Story = StoryObj<typeof meta>

export const Horizontal: Story = {
  args: { orientation: 'horizontal', decorative: true },
  render: (args) => (
    <div
      className={css({
        display: 'flex',
        height: '5',
        flexDirection: 'column',
        alignItems: 'center',
        fontSize: 'sm',
        gap: '4',
      })}
    >
      <div>Blog</div>
      <Separator {...args} />
      <div>Docs</div>
      <Separator {...args} />
      <div>Source</div>
    </div>
  ),
}

export const Vertical: Story = {
  args: { orientation: 'vertical', decorative: true },
  render: (args) => (
    <div
      className={css({
        display: 'flex',
        height: '20',
        alignItems: 'center',
        fontSize: 'sm',
        gap: '4',
      })}
    >
      <div>Blog</div>
      <Separator {...args} />
      <div>Docs</div>
      <Separator {...args} />
      <div>Source</div>
    </div>
  ),
}

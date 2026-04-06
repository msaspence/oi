import type { Meta, StoryObj } from '@storybook/react'

import { Slider } from './Slider.tsx'

const meta: Meta<typeof Slider> = { component: Slider }

export default meta
type Story = StoryObj<typeof Slider>

export const Default: Story = {
  args: {
    label: 'Distance',
    min: 0,
    max: 100,
    defaultValue: [20],
    values: 'tooltip',
  },
}

export const WithMarks: Story = {
  args: {
    label: 'Distance',
    min: 0,
    max: 100,
    defaultValue: [20],
    marks: [
      { value: 0, label: '0km' },
      { value: 50, label: '50km' },
      { value: 100, label: '100km' },
    ],
  },
}

export const Range: Story = {
  args: { label: 'Range', min: 0, max: 100, defaultValue: [20, 80] },
}

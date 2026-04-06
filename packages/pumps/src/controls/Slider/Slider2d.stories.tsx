import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'

import { Slider2d, type Slider2dDatum } from './Slider2d.tsx'

const meta: Meta<typeof Slider2d> = { component: Slider2d }

export default meta

type StoryArgs = React.ComponentProps<typeof Slider2d> & {
  initialValue?: Slider2dDatum[]
}

// Interpolate between two hex colors
const lerpColor = (a: string, b: string, amount: number) => {
  const ah = parseInt(a.replace(/#/g, ''), 16),
    ar = ah >> 16,
    ag = (ah >> 8) & 0xff,
    ab = ah & 0xff,
    bh = parseInt(b.replace(/#/g, ''), 16),
    br = bh >> 16,
    bg = (bh >> 8) & 0xff,
    bb = bh & 0xff,
    rr = ar + amount * (br - ar),
    rg = ag + amount * (bg - ag),
    rb = ab + amount * (bb - ab)

  return (
    '#' +
    (
      (1 << 24) +
      (Math.round(rr) << 16) +
      (Math.round(rg) << 8) +
      Math.round(rb)
    )
      .toString(16)
      .slice(1)
  )
}

// Wrapper to handle state
const Slider2dWrapper = (args: StoryArgs) => {
  const [value, setValue] = useState<Slider2dDatum[]>(
    args.value || args.initialValue || [],
  )
  return (
    <Slider2d
      {...args}
      onChange={(datums) => {
        setValue(
          datums.map(({ x, y }) => {
            // Calculate t from 0 to 1 based on y
            const t = Math.max(0, Math.min(1, y / 100))
            let color
            if (t < 0.5) {
              // Red to Yellow
              color = lerpColor('#ef4444', '#eab308', t * 2)
            } else {
              // Yellow to Green
              color = lerpColor('#eab308', '#22c55e', (t - 0.5) * 2)
            }
            return { x, y, color }
          }),
        )
      }}
      value={value}
    />
  )
}

export const Default: StoryObj<StoryArgs> = {
  args: {
    initialValue: [
      { x: 50, y: 50, color: '#3b82f6' }, // Blue
    ],
    label: 'Volume & Balance',
    maxX: 100,
    maxY: 100,
    minX: 0,
    minY: 0,
    xLabel: 'Vol',
    yLabel: 'Bal',
  },
  render: (args) => <Slider2dWrapper {...args} />,
}

export const MultipleThumbs: StoryObj<StoryArgs> = {
  args: {
    initialValue: [
      { x: 20, y: 0, color: '#ef4444' }, // Red
      { x: 50, y: 50, color: '#22c55e' }, // Green
      { x: 80, y: 100, color: '#eab308' }, // Yellow
    ],
    label: 'Mixer',
    maxX: 100,
    maxY: 100,
    minX: 0,
    minY: 0,
  },
  render: (args) => <Slider2dWrapper {...args} />,
}

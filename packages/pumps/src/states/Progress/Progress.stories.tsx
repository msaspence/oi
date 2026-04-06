import type { StoryContext } from '@storybook/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ComponentProps, ReactNode } from 'react'
import { useEffect, useState } from 'react'

import { css } from '@msaspence/styled-system/css'

import { Button } from '../../controls/Button/Button.tsx'
import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { StorybookVariants } from '../../storybook/StorybookVariants.tsx'
import { Progress } from './Progress.tsx'

const meta = {
  component: Progress,
  title: 'States/Progress',
  tags: ['autodocs'],
} satisfies Meta<typeof Progress>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { value: 0.6 },
  argTypes: {
    value: { control: { type: 'number', min: 0, max: 1, step: 0.05 } },
    title: { control: 'text' },
    showPercentage: { control: 'boolean' },
  },
  render: (args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <Width>
          <Progress {...args} />
        </Width>
      </StorybookExample>
    )
  },
}

export const WithTitle: Story = {
  args: { title: 'Order progress', value: 0.7 },
  render: (args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <Width>
          <Progress {...args} />
        </Width>
      </StorybookExample>
    )
  },
}

export const WithPercentage: Story = {
  args: { value: 0.45, showPercentage: true },
  render: (args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <Width>
          <Progress {...args} />
        </Width>
      </StorybookExample>
    )
  },
}

export const Both: Story = {
  args: { title: 'Backup complete', showPercentage: true, value: 0.24 },
  render: (args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <Width>
          <Progress {...args} />
        </Width>
      </StorybookExample>
    )
  },
}

const valueVariants = {
  '0%': 0,
  '25%': 0.25,
  '50%': 0.5,
  '75%': 0.75,
  '100%': 1,
} as const

export function Values() {
  return (
    <StorybookVariants
      render={(value) => (
        <Width>
          <Progress value={value} />
        </Width>
      )}
      variant="value"
      variants={valueVariants}
    />
  )
}

export function Indeterminate(args: unknown, storyContext: StoryContext) {
  return (
    <StorybookExample storyContext={storyContext}>
      <Width>
        <Progress />
      </Width>
    </StorybookExample>
  )
}

export function SimulatedProgress() {
  return <SimulatedState />
}

export function DisabledPulse() {
  return <SimulatedState disablePulse />
}

function Width({ children }: { children: ReactNode }) {
  return <div style={{ width: 240 }}>{children}</div>
}

function SimulatedState(props: ComponentProps<typeof Progress>) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setValue((prev) => {
        if (prev >= 1) {
          return 1
        }
        return prev + Math.random() * 0.2
      })
    }, 500)
    return () => clearInterval(interval)
  }, [])
  return (
    <Width>
      <Progress
        showPercentage
        title="Simulated Progress"
        {...props}
        value={value}
      />
      <Button className={css({ marginTop: 4 })} onClick={() => setValue(0)}>
        Reset
      </Button>
    </Width>
  )
}

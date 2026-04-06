import type { Meta, StoryContext, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import type { RadioGroupProps } from './Radio.tsx'
import { RadioGroup } from './Radio.tsx'

const meta = {
  component: RadioGroup,
  title: 'Controls/RadioGroup',
  parameters: {
    docs: {
      description: {
        component:
          'A set of checkable buttons—known as radio buttons—where no more than one of the buttons can be checked at a time.',
      },
    },
  },
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

function ControlledExample({
  storyContext,
  ...args
}: { storyContext: StoryContext } & RadioGroupProps) {
  const [value, setValue] = useState(args.value ?? '')
  return (
    <StorybookExample
      code={`
function MyRadioGroup() {
  const [value, setValue] = useState('')
  return (
    <RadioGroup
      value={value}
      onChange={setValue}
    />
  )
}
`}
      storyContext={storyContext}
    >
      <RadioGroup {...args} onChange={(val) => setValue(val)} value={value} />
      <div style={{ marginTop: 8, fontSize: 12 }}>
        Current value: <code>{value || '(none)'}</code>
      </div>
      <div
        onClick={() =>
          setValue((currentValue) => {
            if (currentValue === 'default') return 'comfortable'
            if (currentValue === 'comfortable') return 'compact'
            return 'default'
          })
        }
      >
        Next
      </div>
    </StorybookExample>
  )
}

const options = [
  { value: 'default', label: 'Default' },
  { value: 'comfortable', label: 'Comfortable' },
  { value: 'compact', label: 'Compact' },
]

function defaultRender(args: RadioGroupProps, storyContext: StoryContext) {
  return (
    <StorybookExample storyContext={storyContext}>
      <RadioGroup {...args} />
    </StorybookExample>
  )
}

export const Default: Story = { args: { options }, render: defaultRender }

export const Controlled: Story = {
  args: { options },
  render: (args, storyContext) => (
    <ControlledExample storyContext={storyContext} {...args} />
  ),
}
export const WithDefaultValue: Story = {
  args: { options, defaultValue: 'comfortable' },
  render: defaultRender,
}

export const Disabled: Story = {
  args: { options, disabled: true, value: 'default' },
  render: defaultRender,
}

const optionsWithHints = [
  { value: 'default', label: 'Default', hint: 'Standard spacing and sizing' },
  {
    value: 'comfortable',
    label: 'Comfortable',
    hint: 'More padding and larger elements',
  },
  {
    value: 'compact',
    label: 'Compact',
    hint: 'Reduced spacing for dense layouts',
  },
]

export const WithHints: Story = {
  args: { options: optionsWithHints },
  render: defaultRender,
}

const autoFocusOptions = [
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' },
]

export const WithAutoFocus: Story = {
  args: { options: autoFocusOptions, autoFocus: true },
  render: defaultRender,
  parameters: {
    docs: {
      description: {
        story:
          'The first radio button is automatically focused when the component mounts.',
      },
    },
  },
}

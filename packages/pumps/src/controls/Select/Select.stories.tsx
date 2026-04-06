import type { Meta, StoryContext, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { StorybookVariants } from '../../storybook/StorybookVariants.tsx'
import { Select } from './Select.tsx'

type SelectProps = Parameters<typeof Select>[0]

const fruitOptions: SelectProps['options'] = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Cherry', value: 'cherry' },
  { label: 'Date', value: 'date' },
  { label: 'Elderberry', value: 'elderberry' },
]

const meta = {
  component: Select,
  title: 'Controls/Select',
  args: {
    name: 'fruit-select',
    placeholder: 'Select a fruit',
    options: fruitOptions,
    clearable: false,
    size: 'md',
  },
  argTypes: {
    options: { control: false, table: { disable: true } },
    onChange: { control: false, table: { disable: true } },
    defaultValue: { control: false, table: { disable: true } },
    value: { control: false, table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Accessible select control built on Radix primitives. Provides optional clear affordance, controlled mode, and small or medium sizing.',
      },
    },
  },
} satisfies Meta<typeof Select>

export default meta

type Story = StoryObj<typeof meta>

function defaultRender(args: SelectProps, storyContext: StoryContext) {
  return (
    <StorybookExample exampleWidth={320} storyContext={storyContext}>
      <Select {...args} />
    </StorybookExample>
  )
}

function ControlledSelectExample(args: SelectProps) {
  const [value, setValue] = useState(args.value ?? undefined)
  return (
    <>
      <Select {...args} onChange={setValue} value={value} />
      <div style={{ marginTop: 12, fontSize: 13 }}>
        Current value: <code>{value || '(empty)'}</code>
      </div>
      <div style={{ display: 'flex', marginTop: 12, gap: 8 }}>
        <button onClick={() => setValue('')} type="button">
          Clear
        </button>
        <button onClick={() => setValue('cherry')} type="button">
          Select Cherry
        </button>
      </div>
    </>
  )
}

export const Default: Story = { render: defaultRender }

export const WithDefaultValue: Story = {
  args: { defaultValue: 'banana' },
  render: defaultRender,
  parameters: {
    docs: {
      description: {
        story: 'Select with an initial value via the `defaultValue` prop.',
      },
    },
  },
}

export const Clearable: Story = {
  args: { clearable: true, defaultValue: 'apple' },
  render: defaultRender,
  parameters: {
    docs: {
      description: {
        story:
          'Shows the clear icon when a value is chosen and `clearable` is enabled.',
      },
    },
  },
}

export const Controlled: Story = {
  args: { clearable: true },
  render: (args, storyContext) => (
    <StorybookExample
      code={`const [value, setValue] = useState(args.value ?? '')

return (
  <>
    <Select {...args} onChange={setValue} value={value} />
    <div style={{ marginTop: 12, fontSize: 13 }}>
      Current value: <code>{value || '(empty)'}</code>
    </div>
    <div style={{ display: 'flex', marginTop: 12, gap: 8 }}>
      <button onClick={() => setValue('')} type="button">
        Clear
      </button>
      <button onClick={() => setValue('cherry')} type="button">
        Select Cherry
      </button>
    </div>
  </>
)
)`}
      exampleWidth={320}
      storyContext={storyContext}
    >
      <ControlledSelectExample {...args} />
    </StorybookExample>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Demonstrates controlling the select via `value` and `onChange`.',
      },
    },
  },
}

export const Sizes: Story = {
  args: { clearable: true },
  render: (args) => (
    <StorybookVariants
      render={(variant) => (
        <div key={variant} style={{ maxWidth: 320 }}>
          <Select {...args} size={variant} />
        </div>
      )}
      variant="size"
      variants={{ Small: 'sm', Medium: 'md' }}
    />
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Compare the visual differences between the `sm` and `md` sizes.',
      },
    },
  },
}

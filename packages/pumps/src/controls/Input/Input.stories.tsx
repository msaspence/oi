import type { Meta, StoryObj } from '@storybook/react-vite'
import { SearchIcon } from 'lucide-react'
import { useState } from 'react'

import { css } from '@msaspence/styled-system/css'

import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { StorybookVariants } from '../../storybook/StorybookVariants.tsx'
import type { InputProps } from './Input.tsx'
import { Input } from './Input.tsx'

const meta = {
  component: Input,
  title: 'Controls/Input',
  parameters: {
    docs: {
      description: {
        component:
          'A text input that supports optional prefix, suffix, icon adornments, and a clear button. Combine these props to adapt the field for currency, search, or other specialized entry modes.',
      },
    },
  },
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['text', 'password', 'email', 'search', 'url', 'tel'],
    },
    icon: { control: false, table: { disable: true } },
    onChange: { control: false, table: { disable: true } },
    prefix: { control: false, table: { disable: true } },
    suffix: { control: false, table: { disable: true } },
  },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

function ControlledInput(args: InputProps) {
  const [value, setValue] = useState(args.value ?? '')

  function handleChange(nextValue: string) {
    setValue(nextValue)
  }

  return (
    <>
      <Input {...args} onChange={handleChange} value={value} />
      <div
        className={css({
          marginTop: 4,
          color: 'muted-foreground',
          fontSize: 'sm',
        })}
      >
        Current value: <code>{value || '(empty)'}</code>
      </div>
    </>
  )
}

export const Default: Story = {
  args: {
    name: 'basic-input',
    placeholder: 'Search for products',
    clearable: true,
    autoComplete: 'off',
  },
  render: (args, storyContext) => {
    return (
      <StorybookExample exampleWidth="300px" storyContext={storyContext}>
        <Input {...args} />
      </StorybookExample>
    )
  },
}

export const Password: Story = {
  args: {
    name: 'password-input',
    type: 'password',
    placeholder: 'Enter your password',
    autoComplete: 'current-password',
  },
  render: (args, storyContext) => {
    return (
      <StorybookExample exampleWidth="300px" storyContext={storyContext}>
        <Input {...args} />
      </StorybookExample>
    )
  },
}

export const WithPrefixAndSuffix: Story = {
  args: { name: 'amount-input', placeholder: '1,250.00' },
  render: (args, storyContext) => {
    return (
      <StorybookExample
        exampleWidth="300px"
        notes="Prefix and suffix render within the input chrome. Tooltips are available on suffix content."
        storyContext={storyContext}
      >
        <Input
          {...args}
          prefix="$"
          suffix={{ content: 'USD', tooltip: 'United States Dollar' }}
        />
      </StorybookExample>
    )
  },
}

export const PrefixWithTooltip: Story = {
  args: { name: 'prefix-tooltip-input', placeholder: 'Enter value' },
  render: (args, storyContext) => {
    return (
      <StorybookExample
        exampleWidth="300px"
        notes="Prefix with tooltip support."
        storyContext={storyContext}
      >
        <Input
          {...args}
          prefix={{ content: '%', tooltip: 'Percentage value' }}
        />
      </StorybookExample>
    )
  },
}

export const WithIcon: Story = {
  args: {
    name: 'search-input',
    placeholder: 'Search catalogue',
    clearable: true,
  },
  render: (args, storyContext) => {
    return (
      <StorybookExample exampleWidth="300px" storyContext={storyContext}>
        <Input {...args} icon={<SearchIcon size={16} />} />
      </StorybookExample>
    )
  },
}

export const Controlled: Story = {
  args: {
    name: 'controlled-input',
    value: 'Initial value',
    clearable: true,
    placeholder: 'Edit me',
  },
  render: (args, storyContext) => {
    return (
      <StorybookExample
        code={`function ControlledInput() {
  const [value, setValue] = useState('Initial value')
  return (
    <div>
      <Input value={value} onChange={setValue} clearable />
      <div>Current value: {value || '(empty)'}</div>
    </div>
  )
}`}
        exampleWidth="300px"
        storyContext={storyContext}
      >
        <ControlledInput {...args} />
      </StorybookExample>
    )
  },
}

export const Disabled: Story = {
  render: (args, storyContext) => (
    <StorybookExample exampleWidth="300px" storyContext={storyContext}>
      <Input disabled name={'input'} />
    </StorybookExample>
  ),
}

export const Sizes: Story = {
  render: () => (
    <StorybookVariants
      exampleWidth="300px"
      render={(size) => (
        <Input
          clearable
          name="size-input"
          placeholder="Input field"
          size={size}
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
  ),
}

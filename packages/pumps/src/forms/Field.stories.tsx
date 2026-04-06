import type { StoryContext } from '@storybook/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { StorybookExample } from '../storybook/StorybookExample.tsx'
import { StorybookVariants } from '../storybook/StorybookVariants.tsx'
import { Field } from './Field.tsx'

const meta = {
  component: Field,
  title: 'Forms/Field',
  parameters: {
    docs: {
      description: {
        component:
          'Field is a convenience wrapper that renders a label, the requested input control (text, password, passcode, select, combo or radio) and an optional error message.',
      },
    },
  },
} satisfies Meta<typeof Field>

export default meta
type Story = StoryObj<typeof meta>

export const Checkbox: Story = {
  args: {
    type: 'checkbox',
    label: 'Accept terms and conditions',
    name: 'terms-checkbox',
  },
  render: defaultRender,
}

const fruitOptions = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'orange', label: 'Orange' },
  { value: 'kiwi', label: 'Kiwi' },
]

export const Text: Story = {
  name: 'Text',
  args: {
    type: 'text',
    label: 'Text',
    name: 'text-field',
    placeholder: 'Type here…',
    clearable: true,
    autoComplete: 'off',
  },
  render: defaultRender,
}

export const Password: Story = {
  args: {
    type: 'password',
    label: 'Password',
    name: 'password-field',
    placeholder: 'Enter password',
    autoComplete: 'current-password',
  },
  render: defaultRender,
}

export const Passcode: Story = {
  args: { type: 'passcode', label: 'Passcode', name: 'passcode-field' },
  render: defaultRender,
}

export const Select: Story = {
  args: {
    type: 'select',
    label: 'Favorite fruit',
    name: 'fruit-select',
    placeholder: 'Select a fruit…',
    options: fruitOptions,
    clearable: true,
  },
  render: defaultRender,
}

export const Combo: Story = {
  args: {
    type: 'combo',
    label: 'Favorite fruit (combo)',
    name: 'fruit-combo',
    placeholder: 'Search or pick a fruit…',
    options: fruitOptions,
    searchPlaceholder: 'Search fruits…',
    clearable: true,
  },
  render: defaultRender,
}

export const ComboTags: Story = {
  args: {
    type: 'combotags',
    label: 'Favorite fruits (combo tags)',
    name: 'fruit-combotags',
    placeholder: 'Search or pick fruits…',
    options: fruitOptions,
    searchPlaceholder: 'Search fruits…',
    clearable: true,
  },
  render: defaultRender,
}

export const Radio: Story = {
  args: {
    type: 'radio',
    label: 'Favorite fruit',
    name: 'fruit-radio',
    options: fruitOptions,
  },
  render: defaultRender,
}

export const WithError: Story = {
  args: {
    type: 'text',
    label: 'Email',
    name: 'email-field',
    placeholder: 'you@example.com',
    error: { type: 'required', message: 'A value is required' },
  },
  render: defaultRender,
}

export const WithHelpPopover: Story = {
  args: {
    type: 'text',
    label: 'Email',
    name: 'email-field',
    placeholder: 'you@example.com',
    helpPopover: (
      <div>
        <strong>We Respect Your Privacy</strong>
        <br />
        We will never share your email.
      </div>
    ),
  },
  render: defaultRender,
}

export const WithHintText: Story = {
  args: {
    type: 'text',
    label: 'Username',
    name: 'username-field',
    placeholder: 'Enter username',
    hint: 'Must be at least 3 characters long',
  },
  render: defaultRender,
}

export const WithSubFields: Story = {
  args: {
    type: 'checkbox',
    label: 'Enable wait list questions',
    name: 'subfields-enable-wait-list',
    hint: 'Configure follow-up questions once the wait list is active.',
  },
  render: (args, storyContext) => (
    <StorybookExample exampleWidth="420px" storyContext={storyContext}>
      <Field
        {...args}
        subFields={
          <>
            <Field
              label="Wait list flow"
              name="subfields-primary-wait-list-flow"
              type="checkbox"
            />
            <Field
              label="Entry point"
              name="subfields-primary-entry-point"
              type="checkbox"
            />
          </>
        }
      />
    </StorybookExample>
  ),
}

export const Sizes: Story = {
  args: {
    type: 'text',
    label: 'Text',
    name: 'sized-text-field',
    placeholder: 'Type here…',
    clearable: true,
  },
  render: (args) => (
    <StorybookVariants
      exampleWidth={'500px'}
      render={(size) => <Field {...args} size={size} />}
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

function defaultRender(
  args: React.ComponentProps<typeof Field>,
  storyContext: StoryContext,
) {
  return (
    <StorybookExample exampleWidth="300px" storyContext={storyContext}>
      <Field {...args} />
    </StorybookExample>
  )
}

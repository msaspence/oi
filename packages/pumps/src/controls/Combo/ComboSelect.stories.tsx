import type { Meta, StoryContext, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { StorybookVariants } from '../../storybook/StorybookVariants.tsx'
import { ComboSelect } from './ComboSelect.tsx'

const meta = {
  component: ComboSelect,
  title: 'Controls/ComboSelect',
  args: {
    clearable: false,
    placeholder: 'Select an option',
    searchPlaceholder: 'Search options...',
    searchEmpty: 'No results found',
  },
  parameters: {
    docs: {
      description: {
        component:
          'A searchable combo box (select) component with keyboard navigation. Type any character when focused to open the dropdown and search.',
      },
    },
  },
} satisfies Meta<typeof ComboSelect>

export default meta
type Story = StoryObj<typeof meta>

const defaultOptions = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'date', label: 'Date' },
  { value: 'elderberry', label: 'Elderberry' },
  { value: 'fig', label: 'Fig' },
  { value: 'grape', label: 'Grape' },
]

function DefaultExample({
  storyContext,
  ...args
}: { storyContext: StoryContext } & Partial<
  React.ComponentProps<typeof ComboSelect>
>) {
  return (
    <StorybookExample exampleWidth="300px" storyContext={storyContext}>
      <ComboSelect {...args} options={args.options || defaultOptions} />
    </StorybookExample>
  )
}

function PrefilledExample({ storyContext }: { storyContext: StoryContext }) {
  return (
    <StorybookExample exampleWidth="300px" storyContext={storyContext}>
      <ComboSelect
        defaultValue="banana"
        name="prefilled-combo"
        options={defaultOptions}
        placeholder="Select a fruit"
      />
    </StorybookExample>
  )
}

function ClearableExample({ storyContext }: { storyContext: StoryContext }) {
  return (
    <StorybookExample exampleWidth="300px" storyContext={storyContext}>
      <ComboSelect
        clearable
        options={defaultOptions}
        placeholder="Select a fruit"
      />
    </StorybookExample>
  )
}

function LoadingExample({ storyContext }: { storyContext: StoryContext }) {
  return (
    <StorybookExample exampleWidth="300px" storyContext={storyContext}>
      <ComboSelect
        name="loading-combo"
        options={[]}
        optionsLoading
        placeholder="Loading options..."
      />
    </StorybookExample>
  )
}

function ControlledExample({ storyContext }: { storyContext: StoryContext }) {
  const [value, setValue] = useState('')
  const select = (
    <ComboSelect
      clearable
      name="controlled-combo"
      onChange={(newValue) => setValue(newValue)}
      options={defaultOptions}
      placeholder="Select a fruit"
      value={value}
    />
  )
  return (
    <StorybookExample
      code={`
function MyComponent() {
  const [value, setValue] = useState('')
  const select = (
    <ComboSelect
      name="controlled-combo"
      value={value}
      onChange={setValue}
      options={defaultOptions}
      placeholder="Select a fruit"
      clearable
    />
  )
}
`}
      exampleWidth="300px"
      storyContext={storyContext}
    >
      <div>
        {select}
        <div style={{ marginTop: '16px', fontSize: '14px' }}>
          <p>
            Current value: <code>{value || '(empty)'}</code>
          </p>
          <button
            onClick={() => setValue('')}
            style={{ padding: '4px 8px', marginTop: '8px' }}
            type="button"
          >
            Clear
          </button>
          <button
            onClick={() => setValue('grape')}
            style={{ padding: '4px 8px', marginTop: '8px', marginLeft: '8px' }}
            type="button"
          >
            Set to Grape
          </button>
        </div>
      </div>
    </StorybookExample>
  )
}

export const Default: Story = {
  argTypes: {
    clearable: {
      control: { type: 'boolean' },
      description: 'Whether the combo box can be cleared',
    },
    placeholder: {
      control: { type: 'text' },
      description: 'Placeholder text when no option is selected',
    },
  },
  render: (args, storyContext) => (
    <DefaultExample {...args} storyContext={storyContext} />
  ),
}

export const Prefilled: Story = {
  render: (args, storyContext) => (
    <PrefilledExample storyContext={storyContext} />
  ),
  parameters: {
    docs: {
      description: { story: 'ComboSelect box with a pre-selected value.' },
    },
  },
}

export const Clearable: Story = {
  render: (args, storyContext) => (
    <ClearableExample storyContext={storyContext} />
  ),
  parameters: {
    docs: {
      description: {
        story:
          'ComboSelect box with a clear button that allows removing the selected value.',
      },
    },
  },
}

export const Loading: Story = {
  render: (args, storyContext) => (
    <LoadingExample storyContext={storyContext} />
  ),
  parameters: {
    docs: {
      description: {
        story:
          'ComboSelect box showing a loading state while options are fetched.',
      },
    },
  },
}

export const Controlled: Story = {
  render: (args, storyContext) => (
    <ControlledExample storyContext={storyContext} />
  ),
  parameters: {
    docs: {
      description: {
        story:
          'A controlled combo box that shows the current value and provides controls. Try typing a character when focused to open the dropdown with that character in the search.',
      },
    },
  },
}

export const Sizes: Story = {
  render: (args) => (
    <StorybookVariants
      exampleWidth="300px"
      render={(size) => {
        return <ComboSelect {...args} size={size} />
      }}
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

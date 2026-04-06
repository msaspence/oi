import type { Meta, StoryObj } from '@storybook/react-vite'

import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { StorybookVariants } from '../../storybook/StorybookVariants.tsx'
import { ComboTags } from './ComboTags.tsx'

const defaultOptions = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'date', label: 'Date' },
  { value: 'elderberry', label: 'Elderberry' },
  { value: 'fig', label: 'Fig' },
  { value: 'grape', label: 'Grape' },
]

const meta = {
  component: ComboTags,
  title: 'Controls/ComboTags',
  args: {
    addLabel: 'Add Fruit',
    size: 'sm',
    defaultValue: undefined,
    options: defaultOptions,
    placeholder: undefined,
    searchPlaceholder: undefined,
    searchEmpty: undefined,
  },
  parameters: {
    docs: {
      description: {
        component:
          'A searchable combo box (select) component with keyboard navigation. Type any character when focused to open the dropdown and search.',
      },
    },
  },
} satisfies Meta<typeof ComboTags>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <ComboTags {...args} />
    </StorybookExample>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <StorybookVariants
      {...args}
      render={(size) => (
        <div style={{ display: 'flex', gap: '8px' }}>
          <ComboTags
            options={defaultOptions}
            placeholder="Hello there"
            size={size}
          />
        </div>
      )}
      variant="size"
      variants={{
        'Extra small': 'xs',
        Small: 'sm',
        'Medium (default)': 'md',
        Large: 'lg',
      }}
    />
  ),
}

export const WithPlaceholder: Story = {
  render: (args, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <ComboTags
        addLabel="Add Fruit"
        name="placeholder-multi-tag-combo"
        options={defaultOptions}
        placeholder="Add a fruit to eat..."
        searchPlaceholder="Search fruits..."
      />
    </StorybookExample>
  ),
}

import type { Meta, StoryContext, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { Passcode } from './Passcode.tsx'

const meta = {
  component: Passcode,
  title: 'Controls/Passcode',
  args: { disabled: false, name: 'passcode-input' },
  parameters: {
    docs: {
      description: {
        component:
          'A six-digit passcode input component for one-time passwords and verification codes.',
      },
    },
  },
} satisfies Meta<typeof Passcode>

export default meta
type Story = StoryObj<typeof meta>

function defaultRender(
  args: React.ComponentProps<typeof Passcode>,
  storyContext: StoryContext,
) {
  return (
    <StorybookExample storyContext={storyContext}>
      <Passcode {...args} />
    </StorybookExample>
  )
}

function ControlledExample({ storyContext }: { storyContext: StoryContext }) {
  const [value, setValue] = useState('')
  const passcode = (
    <Passcode
      name="controlled-passcode"
      onChange={(newValue) => setValue(newValue)}
      value={value}
    />
  )
  return (
    <StorybookExample
      code={`
function MyPasscode() {
  const [value, setValue] = useState('')
  return (
    <Passcode
      name="controlled-passcode"
      value={value}
      onChange={setValue}
    />
  )
}`}
      storyContext={storyContext}
    >
      <>
        {passcode}
        <div style={{ marginTop: '16px', fontSize: '14px' }}>
          <p>
            Current value: <code>{value || '(empty)'}</code>
          </p>
          <p>Length: {value.length}/6</p>
          <button
            onClick={() => setValue('')}
            style={{ padding: '4px 8px', marginTop: '8px' }}
            type="button"
          >
            Clear
          </button>
          <button
            onClick={() => setValue('123456')}
            style={{ padding: '4px 8px', marginTop: '8px', marginLeft: '8px' }}
            type="button"
          >
            Fill
          </button>
        </div>
      </>
    </StorybookExample>
  )
}

export const Default: Story = {
  argTypes: {
    disabled: {
      control: { type: 'boolean' },
      description: 'Whether the passcode input is disabled',
    },
  },
  render: defaultRender,
}

export const Prefilled: Story = {
  args: { defaultValue: '654321' },
  render: defaultRender,
  parameters: {
    docs: { description: { story: 'Passcode input with a pre-filled value.' } },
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
          'A controlled passcode input that shows the current value and provides controls.',
      },
    },
  },
}

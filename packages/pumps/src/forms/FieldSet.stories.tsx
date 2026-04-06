import type { Meta, StoryContext, StoryObj } from '@storybook/react'
import type { ComponentProps } from 'react'

import { StorybookExample } from '../storybook/StorybookExample.tsx'
import { Field } from './Field.tsx'
import { FieldSet } from './FieldSet.tsx'

const meta = {
  args: { children: 'FieldSet content goes here' },
  component: FieldSet,
  title: 'Forms/FieldSet',
  parameters: {
    docs: {
      description: {
        component:
          'FieldSet is a container component that groups related form fields together with optional legend text and variant spacing options.',
      },
    },
  },
} satisfies Meta<typeof FieldSet>

export default meta
type Story = StoryObj<typeof meta>

function render(
  args: ComponentProps<typeof FieldSet>,
  storyContext: StoryContext,
) {
  const content = (
    <FieldSet {...args}>
      <Field
        label="First Name"
        name="firstName"
        placeholder="Enter first name"
      />
      <Field label="Last Name" name="lastName" placeholder="Enter last name" />
      <Field label="Email" name="email" placeholder="you@example.com" />
    </FieldSet>
  )
  return (
    <StorybookExample code={content} storyContext={storyContext}>
      <div style={{ maxWidth: 480 }}>{content}</div>
    </StorybookExample>
  )
}

export const Default: Story = { args: {}, render }

export const WithLabel: Story = {
  args: { label: 'Account Information' },
  render,
}

export function MultipleFieldSets(_args: unknown, storyContext: StoryContext) {
  const content = (
    <>
      <FieldSet label="Account Details" variant="default">
        <Field label="Username" name="username" placeholder="Enter username" />
        <Field
          label="Password"
          name="password"
          placeholder="Enter password"
          type="password"
        />
      </FieldSet>

      <FieldSet label="Personal Information" variant="default">
        <Field
          label="First Name"
          name="firstName"
          placeholder="Enter first name"
        />
        <Field
          label="Last Name"
          name="lastName"
          placeholder="Enter last name"
        />
        <Field label="Email" name="email" placeholder="you@example.com" />
      </FieldSet>

      <FieldSet label="Preferences" variant="default">
        <Field
          label="Subscribe to newsletter"
          name="newsletter"
          type="checkbox"
        />
        <Field
          label="Enable notifications"
          name="notifications"
          type="checkbox"
        />
      </FieldSet>
    </>
  )
  return (
    <StorybookExample code={content} storyContext={storyContext}>
      <div
        style={{
          display: 'flex',
          maxWidth: 480,
          flexDirection: 'column',
          gap: 24,
        }}
      >
        {content}
      </div>
    </StorybookExample>
  )
}

export const CollapsedSpacing: Story = {
  name: 'Collapsed Spacing',
  args: { label: 'Compact Form', variant: 'collapsed' },
  render,
}

export const ExpandedSpacing: Story = {
  name: 'Expanded Spacing',
  args: { label: 'Spacious Form', variant: 'expanded' },
  render,
}

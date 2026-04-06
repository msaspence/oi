import type { Meta, StoryObj } from '@storybook/react-vite'

import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { StorybookVariants } from '../../storybook/StorybookVariants.tsx'
import { DebugInspectorStatusBadge } from './DebugInspectorStatusBadge.tsx'
import {
  DebugInspectorCollapsible,
  DebugInspectorContent,
  DebugInspectorData,
  DebugInspectorHeader,
} from './index.ts'

const meta = {
  component: DebugInspectorCollapsible,
  title: 'Debug/DebugInspector',
  tags: ['autodocs'],
} satisfies Meta<typeof DebugInspectorCollapsible>

export default meta

type Story = StoryObj<typeof meta>

const sampleData = {
  query: 'What is the weather?',
  location: 'London',
  units: 'celsius',
}

export const Default: Story = {
  render: (_, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <DebugInspectorCollapsible defaultOpen>
        <DebugInspectorHeader state="complete" title="Weather Tool" />
        <DebugInspectorContent>
          <DebugInspectorData data={sampleData} />
        </DebugInspectorContent>
      </DebugInspectorCollapsible>
    </StorybookExample>
  ),
}

export const WithStringData: Story = {
  render: (_, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <DebugInspectorCollapsible defaultOpen>
        <DebugInspectorHeader state="complete" title="Text Output" />
        <DebugInspectorContent>
          <DebugInspectorData
            data="This is a plain string response from the tool."
            label="Output"
          />
        </DebugInspectorContent>
      </DebugInspectorCollapsible>
    </StorybookExample>
  ),
}

export const WithDataLabel: Story = {
  render: (_, storyContext) => (
    <StorybookExample storyContext={storyContext}>
      <DebugInspectorCollapsible defaultOpen>
        <DebugInspectorHeader state="complete" title="Weather Tool" />
        <DebugInspectorContent>
          <DebugInspectorData data={sampleData} label="Data" />
        </DebugInspectorContent>
      </DebugInspectorCollapsible>
    </StorybookExample>
  ),
}

const stateLabels = {
  Loading: 'loading',
  Completed: 'complete',
  Error: 'error',
  Pending: 'pending',
  Approved: 'approved',
  Denied: 'denied',
} as const

export function StatusBadgeVariants() {
  return (
    <StorybookVariants
      render={(state) => <DebugInspectorStatusBadge state={state} />}
      variant="state"
      variants={stateLabels}
    />
  )
}

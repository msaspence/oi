import type { Meta, StoryObj } from '@storybook/react-vite'

import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { exampleSidebar } from './exampleSidebar.tsx'
import { Sidebar } from './index.ts'

const meta = { component: Sidebar } satisfies Meta<typeof Sidebar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { children: null },
  parameters: { layout: 'fullscreen' },
  render: (args, context) => {
    return (
      <div style={{ display: 'flex', height: '100svh' }}>
        <div style={{ width: '250px' }}>{exampleSidebar()}</div>
        <div style={{ overflow: 'auto', flexGrow: 1, padding: '16px' }}>
          <StorybookExample code={exampleSidebar()} storyContext={context} />
        </div>
      </div>
    )
  },
}

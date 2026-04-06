import type { Meta, StoryObj } from '@storybook/react'

import { css } from '@msaspence/styled-system/css'

import { JsxCode } from '../../debug/Code/index.ts'
import { exampleSidebar } from '../../navigation/Sidebar/exampleSidebar.tsx'
import { LoremText } from '../../storybook/LoremText.tsx'
import { AppSidebarLayout } from './index.ts'

const meta = {
  component: AppSidebarLayout,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof AppSidebarLayout>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { children: 'Inset content' },
  render: (args) => (
    <AppSidebarLayout
      sidebar={
        <div style={{ padding: '16px' }}>
          Sidebar content
          <LoremText paragraphs={5} />
        </div>
      }
    >
      <div style={{ padding: '16px' }}>
        {args.children}
        <JsxCode className={css.raw({ marginY: '16px' })}>
          <AppSidebarLayout
            sidebar={
              <div style={{ padding: '16px' }}>
                Sidebar content
                <LoremText paragraphs={5} />
              </div>
            }
          >
            {args.children}
            <LoremText />
          </AppSidebarLayout>
        </JsxCode>
        <LoremText />
      </div>
    </AppSidebarLayout>
  ),
}

export const WithSidebar: Story = {
  args: { children: 'Inset content' },
  render: (args) => (
    <AppSidebarLayout sidebar={exampleSidebar()}>
      <div style={{ padding: '16px' }}>
        {args.children}
        <JsxCode className={css.raw({ marginY: '16px' })}>
          <AppSidebarLayout sidebar={exampleSidebar()}>
            {args.children}
            <LoremText />
          </AppSidebarLayout>
        </JsxCode>
        <LoremText />
      </div>
    </AppSidebarLayout>
  ),
}

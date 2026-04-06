import type { Meta, StoryObj } from '@storybook/react-vite'

import { LoremText } from '../../storybook/LoremText.tsx'
import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { PageSidebarLayout } from './PageSidebarLayout.tsx'

const meta = {
  component: PageSidebarLayout,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof PageSidebarLayout>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { children: 'Inset content', sidebar: 'Sidebar content' },
  render: ({ children, sidebar }, storyContext) => (
    <PageSidebarLayout
      sidebar={
        <div>
          {sidebar}
          <LoremText paragraphs={2} />
        </div>
      }
    >
      <div>
        {children}
        <StorybookExample
          code={
            <PageSidebarLayout sidebar={sidebar}>{children}</PageSidebarLayout>
          }
          storyContext={storyContext}
        />
        <LoremText />
      </div>
    </PageSidebarLayout>
  ),
}

export const WithHeader: Story = {
  args: { children: 'Inset content', sidebar: 'Sidebar content' },
  render: ({ children, sidebar }, storyContext) => {
    return (
      <>
        <h1>Page with Sidebar</h1>
        <PageSidebarLayout
          sidebar={
            <div>
              {sidebar}
              <LoremText paragraphs={2} />
            </div>
          }
        >
          <div>
            {children}
            <StorybookExample
              code={
                <PageSidebarLayout sidebar={sidebar}>
                  {children}
                </PageSidebarLayout>
              }
              storyContext={storyContext}
            />
            <LoremText />
          </div>
        </PageSidebarLayout>
      </>
    )
  },
}

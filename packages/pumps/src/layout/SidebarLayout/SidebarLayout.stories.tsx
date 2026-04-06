import type { Meta, StoryObj } from '@storybook/react-vite'

import { LoremText } from '../../storybook/LoremText.tsx'
import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import {
  SidebarLayout,
  SidebarLayoutInset,
  SidebarLayoutSidebar,
} from './index.ts'

const meta = {
  component: SidebarLayout,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof SidebarLayout>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (_, storyContext) => (
    <SidebarLayout>
      <SidebarLayoutSidebar
        style={{ padding: '16px', background: 'lightgreen' }}
      >
        SidebarLayoutSidebar content
      </SidebarLayoutSidebar>
      <SidebarLayoutInset style={{ padding: '16px', background: 'lightblue' }}>
        SidebarLayoutInset content
        <StorybookExample
          code={
            <SidebarLayout>
              <SidebarLayoutSidebar>
                <code>SidebarLayoutSidebar</code> content
              </SidebarLayoutSidebar>
              <SidebarLayoutInset>
                <code>SidebarLayoutInset</code> content
              </SidebarLayoutInset>
            </SidebarLayout>
          }
          notes="The SidebarLayout component is a primitive layout component and
              not intended for apps to use directly. Consider using
              AppSidebarLayout or PageSidebarLayout components instead."
          storyContext={storyContext}
        />
      </SidebarLayoutInset>
    </SidebarLayout>
  ),
}

export const ScreenScroll: Story = {
  render: (args, storyContext) => (
    <div>
      <div
        style={{ height: '100px', padding: '16px', backgroundColor: '#f0f0f0' }}
      >
        Page header
      </div>
      <SidebarLayout>
        <SidebarLayoutSidebar
          style={{ padding: '16px', background: 'lightgreen' }}
        >
          <code>SidebarLayoutSidebar</code> content
          <LoremText paragraphs={2} />
        </SidebarLayoutSidebar>
        <SidebarLayoutInset
          style={{ padding: '16px', background: 'lightblue' }}
        >
          <StorybookExample
            code={
              <div>
                <div className="page-header">Page header</div>
                <SidebarLayout>
                  <SidebarLayoutSidebar>
                    SidebarLayoutSidebar content
                  </SidebarLayoutSidebar>
                  <SidebarLayoutInset>
                    SidebarLayoutInset content
                  </SidebarLayoutInset>
                </SidebarLayout>
              </div>
            }
            storyContext={storyContext}
          />
          <LoremText />
        </SidebarLayoutInset>
      </SidebarLayout>
    </div>
  ),
}

export const WithStickySidebar: Story = {
  render: (args, storyContext) => (
    <div>
      <div
        style={{ height: '100px', padding: '16px', backgroundColor: '#f0f0f0' }}
      >
        Page header
      </div>
      <SidebarLayout>
        <SidebarLayoutSidebar
          sticky
          style={{ padding: '16px', background: 'lightgreen' }}
        >
          <code>SidebarLayoutSidebar</code> content
          <LoremText paragraphs={2} />
        </SidebarLayoutSidebar>
        <SidebarLayoutInset
          style={{ padding: '16px', background: 'lightblue' }}
        >
          <StorybookExample
            code={
              <div>
                <div className="page-header">Page header</div>
                <SidebarLayout>
                  <SidebarLayoutSidebar sticky>
                    SidebarLayoutSidebar content
                  </SidebarLayoutSidebar>
                  <SidebarLayoutInset>
                    SidebarLayoutInset content
                  </SidebarLayoutInset>
                </SidebarLayout>
              </div>
            }
            storyContext={storyContext}
          />
          <LoremText />
        </SidebarLayoutInset>
      </SidebarLayout>
    </div>
  ),
}

export const ColumnScroll: Story = {
  render: (args, storyContext) => (
    <div>
      <SidebarLayout scrollColumns>
        <SidebarLayoutSidebar
          style={{ padding: '16px', background: 'lightgreen' }}
        >
          <code>SidebarLayoutSidebar</code> content
          <LoremText paragraphs={10} />
        </SidebarLayoutSidebar>
        <SidebarLayoutInset
          style={{ padding: '16px', background: 'lightblue' }}
        >
          <StorybookExample
            code={
              <SidebarLayout scrollColumns>
                <SidebarLayoutSidebar>
                  SidebarLayoutSidebar content
                </SidebarLayoutSidebar>
                <SidebarLayoutInset>
                  SidebarLayoutInset content
                </SidebarLayoutInset>
              </SidebarLayout>
            }
            storyContext={storyContext}
          />
          <LoremText paragraphs={10} />
        </SidebarLayoutInset>
      </SidebarLayout>
    </div>
  ),
}

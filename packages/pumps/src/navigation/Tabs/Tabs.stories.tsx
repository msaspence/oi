import type { Meta, StoryObj } from '@storybook/react-vite'
import { HomeIcon, MessageSquareIcon, UserIcon } from 'lucide-react'
import { useState } from 'react'

import { Button } from '../../controls/Button/Button.tsx'
import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './index.ts'

const meta = { component: Tabs } satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { defaultValue: 'account' },
  render: (args, context) => (
    <StorybookExample storyContext={context}>
      <Tabs {...args}>
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          Make changes to your account here.
        </TabsContent>
        <TabsContent value="password">Change your password here.</TabsContent>
        <TabsContent value="settings">Manage your settings here.</TabsContent>
      </Tabs>
    </StorybookExample>
  ),
}

export const WithIcons: Story = {
  args: { defaultValue: 'home' },
  render: (args, context) => (
    <StorybookExample storyContext={context}>
      <Tabs {...args}>
        <TabsList>
          <TabsTrigger value="home">
            <HomeIcon />
            Home
          </TabsTrigger>
          <TabsTrigger value="profile">
            <UserIcon />
            Profile
          </TabsTrigger>
          <TabsTrigger value="messages">
            <MessageSquareIcon />
            Messages
          </TabsTrigger>
        </TabsList>
        <TabsContent value="home">Welcome to your home page.</TabsContent>
        <TabsContent value="profile">View and edit your profile.</TabsContent>
        <TabsContent value="messages">Check your messages here.</TabsContent>
      </Tabs>
    </StorybookExample>
  ),
}

export const Disabled: Story = {
  args: { defaultValue: 'tab1' },
  render: (args, context) => (
    <StorybookExample storyContext={context}>
      <Tabs {...args}>
        <TabsList>
          <TabsTrigger value="tab1">Active Tab</TabsTrigger>
          <TabsTrigger disabled value="tab2">
            Disabled Tab
          </TabsTrigger>
          <TabsTrigger value="tab3">Another Tab</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">This tab is active.</TabsContent>
        <TabsContent value="tab2">
          This tab is disabled and cannot be selected.
        </TabsContent>
        <TabsContent value="tab3">This is another active tab.</TabsContent>
      </Tabs>
    </StorybookExample>
  ),
}

export const ManyTabs: Story = {
  args: { defaultValue: 'tab1' },
  render: (args, context) => (
    <StorybookExample storyContext={context}>
      <Tabs {...args}>
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
          <TabsTrigger value="tab3">Tab 3</TabsTrigger>
          <TabsTrigger value="tab4">Tab 4</TabsTrigger>
          <TabsTrigger value="tab5">Tab 5</TabsTrigger>
          <TabsTrigger value="tab6">Tab 6</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content for Tab 1</TabsContent>
        <TabsContent value="tab2">Content for Tab 2</TabsContent>
        <TabsContent value="tab3">Content for Tab 3</TabsContent>
        <TabsContent value="tab4">Content for Tab 4</TabsContent>
        <TabsContent value="tab5">Content for Tab 5</TabsContent>
        <TabsContent value="tab6">Content for Tab 6</TabsContent>
      </Tabs>
    </StorybookExample>
  ),
}

export const Controlled: Story = {
  args: { value: 'overview' },
  render: (args, context) => (
    <StorybookExample
      code={`function ControlledExample() {
  const [value, setValue] = useState('tab1')
  return (
    <>
      <div style={{ marginBottom: '20px' }}>
        <div style={{ marginBottom: '10px' }}>Current Tab: {value}</div>
        <Button
          onClick={() =>
            setValue((prev) => {
              if (prev === 'tab1') return 'tab2'
              if (prev === 'tab2') return 'tab3'
              return 'tab1'
            })
          }
        >
          Next Tab
        </Button>
      </div>
      <Tabs onValueChange={setValue} value={value}>
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
          <TabsTrigger value="tab3">Tab 3</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content for Tab 1</TabsContent>
        <TabsContent value="tab2">Content for Tab 2</TabsContent>
        <TabsContent value="tab3">Content for Tab 3</TabsContent>
      </Tabs>
    </>
  )
}`}
      storyContext={context}
    >
      <ControlledExample />
    </StorybookExample>
  ),
}

function ControlledExample() {
  const [value, setValue] = useState('tab1')
  return (
    <>
      <div style={{ marginBottom: '20px' }}>
        <div style={{ marginBottom: '10px' }}>Current Tab: {value}</div>
        <Button
          onClick={() =>
            setValue((prev) => {
              if (prev === 'tab1') return 'tab2'
              if (prev === 'tab2') return 'tab3'
              return 'tab1'
            })
          }
        >
          Next Tab
        </Button>
      </div>
      <Tabs onValueChange={setValue} value={value}>
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
          <TabsTrigger value="tab3">Tab 3</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content for Tab 1</TabsContent>
        <TabsContent value="tab2">Content for Tab 2</TabsContent>
        <TabsContent value="tab3">Content for Tab 3</TabsContent>
      </Tabs>
    </>
  )
}

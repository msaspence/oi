// @vitest-environment happy-dom
import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'

import { ThemeProvider } from '@msaspence/client-context'

import { Tabs } from './Tabs.tsx'
import { TabsContent } from './TabsContent.tsx'
import { TabsList } from './TabsList.tsx'
import { TabsTrigger } from './TabsTrigger.tsx'

function renderTabs(ui: React.ReactElement) {
  return render(<ThemeProvider theme="light">{ui}</ThemeProvider>)
}

describe('Tabs', () => {
  it('renders default tab content based on defaultValue', () => {
    expect.assertions(1)
    renderTabs(
      <Tabs defaultValue="account">
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
        </TabsList>
        <TabsContent value="account">Account Content</TabsContent>
        <TabsContent value="password">Password Content</TabsContent>
      </Tabs>,
    )

    expect(screen.getByText('Account Content')).toBeVisible()
  })

  it('switches content when a different tab is selected', async () => {
    expect.assertions(2)
    renderTabs(
      <Tabs defaultValue="account">
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
        </TabsList>
        <TabsContent value="account">Account Content</TabsContent>
        <TabsContent value="password">Password Content</TabsContent>
      </Tabs>,
    )

    expect(screen.getByText('Account Content')).toBeVisible()
    await userEvent.click(screen.getByRole('tab', { name: 'Password' }))
    expect(screen.getByText('Password Content')).toBeVisible()
  })

  it('does not change to a disabled tab when clicked', async () => {
    expect.assertions(2)
    renderTabs(
      <Tabs defaultValue="active">
        <TabsList>
          <TabsTrigger value="active">Active Tab</TabsTrigger>
          <TabsTrigger disabled value="disabled">
            Disabled Tab
          </TabsTrigger>
        </TabsList>
        <TabsContent value="active">Active Content</TabsContent>
        <TabsContent value="disabled">Disabled Content</TabsContent>
      </Tabs>,
    )

    await userEvent.click(screen.getByRole('tab', { name: 'Disabled Tab' }))
    expect(screen.getByText('Active Content')).toBeVisible()
    expect(screen.queryByText('Disabled Content')).not.toBeInTheDocument()
  })

  it('can be controlled by value/onValueChange', async () => {
    expect.assertions(3)
    function ControlledHarness() {
      const [value, setValue] = useState<'one' | 'two'>('one')

      return (
        <Tabs onValueChange={(v) => setValue(v as 'one' | 'two')} value={value}>
          <TabsList>
            <TabsTrigger value="one">One</TabsTrigger>
            <TabsTrigger value="two">Two</TabsTrigger>
          </TabsList>
          <TabsContent value="one">First</TabsContent>
          <TabsContent value="two">Second</TabsContent>
        </Tabs>
      )
    }

    renderTabs(<ControlledHarness />)
    expect(screen.getByText('First')).toBeVisible()
    await userEvent.click(screen.getByRole('tab', { name: 'Two' }))
    expect(screen.getByText('Second')).toBeVisible()
    await userEvent.click(screen.getByRole('tab', { name: 'One' }))
    expect(screen.getByText('First')).toBeVisible()
  })

  it('persists active tab to localStorage when stateKey is provided', async () => {
    expect.assertions(3)
    localStorage.clear()
    const stateKey = 'test-tabs-persistence'

    renderTabs(
      <Tabs defaultValue="account" stateKey={stateKey}>
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
        </TabsList>
        <TabsContent value="account">Account Content</TabsContent>
        <TabsContent value="password">Password Content</TabsContent>
      </Tabs>,
    )

    expect(screen.getByText('Account Content')).toBeVisible()

    await userEvent.click(screen.getByRole('tab', { name: 'Password' }))
    expect(screen.getByText('Password Content')).toBeVisible()

    expect(localStorage.getItem(stateKey)).toBe(JSON.stringify('password'))
  })
})

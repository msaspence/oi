// @vitest-environment happy-dom
import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { ThemeProvider } from '@msaspence/client-context'

import { Button } from '../../controls/Button/Button.tsx'
import { Dropdown } from './Dropdown.tsx'
import { DropdownMenuContent } from './DropdownMenuContent.tsx'
import { DropdownMenuItem } from './DropdownMenuItem.tsx'
import { DropdownMenuLabel } from './DropdownMenuLabel.tsx'
import { DropdownMenuSeparator } from './DropdownMenuSeparator.tsx'
import { DropdownTrigger } from './DropdownTrigger.tsx'

function renderDropdown() {
  return render(
    <ThemeProvider theme="light">
      <Dropdown>
        <DropdownTrigger asChild>
          <Button variant="outline">Open Menu</Button>
        </DropdownTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Profile</DropdownMenuLabel>
          <DropdownMenuItem>Account</DropdownMenuItem>
          <DropdownMenuItem>Billing</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Sign out</DropdownMenuItem>
        </DropdownMenuContent>
      </Dropdown>
    </ThemeProvider>,
  )
}

describe('Dropdown', () => {
  it('toggles menu visibility on trigger click', async () => {
    expect.assertions(2)
    renderDropdown()
    expect(screen.queryByText('Profile')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Open Menu' }))
    expect(screen.getByText('Profile')).toBeVisible()
  })
})

// @vitest-environment happy-dom
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ThemeProvider } from '@msaspence/client-context'

import { Menu } from './Menu.tsx'
import { MenuItem } from './MenuItem.tsx'
import { MenuLabel } from './MenuLabel.tsx'
import { MenuSeparator } from './MenuSeparator.tsx'
import { MenuShortcut } from './MenuShortcut.tsx'

function renderMenu() {
  return render(
    <ThemeProvider theme="light">
      <Menu>
        <MenuLabel>Applications</MenuLabel>
        <MenuItem>Calendar</MenuItem>
        <MenuItem>
          Messages <MenuShortcut>⌘+M</MenuShortcut>
        </MenuItem>
        <MenuItem>Settings</MenuItem>
        <MenuSeparator />
        <MenuItem>Logout</MenuItem>
      </Menu>
    </ThemeProvider>,
  )
}

describe('Menu', () => {
  it('renders all menu items and label', () => {
    expect.assertions(5)
    renderMenu()
    expect(screen.getByText('Applications')).toBeVisible()
    expect(screen.getByText('Calendar')).toBeVisible()
    expect(screen.getByText('Messages')).toBeVisible()
    expect(screen.getByText('Settings')).toBeVisible()
    expect(screen.getByText('Logout')).toBeVisible()
  })
})

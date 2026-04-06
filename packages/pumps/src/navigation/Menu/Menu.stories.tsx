import type { Meta, StoryObj } from '@storybook/react-vite'
import { EarIcon } from 'lucide-react'

import { css } from '@msaspence/styled-system/css'

import { Menu } from './Menu.tsx'
import { MenuItem } from './MenuItem.tsx'
import { MenuLabel } from './MenuLabel.tsx'
import { MenuSeparator } from './MenuSeparator.tsx'
import { MenuShortcut } from './MenuShortcut.tsx'

const meta = {
  component: Menu,
  render: () => (
    <div className={css({ width: 64 })}>
      <Menu>
        <MenuLabel>Applications</MenuLabel>
        <MenuItem>Calendar</MenuItem>
        <MenuItem>
          Messages <MenuShortcut>⌘+M</MenuShortcut>
        </MenuItem>
        <MenuItem>
          <EarIcon />
          With Icon
        </MenuItem>
        <MenuItem>Settings</MenuItem>
        <MenuSeparator />
        <MenuItem>Logout</MenuItem>
      </Menu>
    </div>
  ),
} satisfies Meta<typeof Menu>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {}

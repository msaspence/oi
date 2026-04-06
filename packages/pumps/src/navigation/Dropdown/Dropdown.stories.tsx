import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from '../../controls/Button/Button.tsx'
import { Dropdown } from './Dropdown.tsx'
import { DropdownChevron } from './DropdownChevron.tsx'
import { DropdownMenuContent } from './DropdownMenuContent.tsx'
import { DropdownMenuGroup } from './DropdownMenuGroup.tsx'
import { DropdownMenuItem } from './DropdownMenuItem.tsx'
import { DropdownMenuLabel } from './DropdownMenuLabel.tsx'
import { DropdownMenuSeparator } from './DropdownMenuSeparator.tsx'
import { DropdownTrigger } from './DropdownTrigger.tsx'

const meta = {
  component: Dropdown,
  render: () => (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button iconEnd={<DropdownChevron />} variant="outline">
          Open Menu
        </Button>
      </DropdownTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Profile</DropdownMenuLabel>
        <DropdownMenuGroup>
          <DropdownMenuItem>Account</DropdownMenuItem>
          <DropdownMenuItem>Billing</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuItem>Settings</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Sign out</DropdownMenuItem>
      </DropdownMenuContent>
    </Dropdown>
  ),
} satisfies Meta<typeof Dropdown>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {}

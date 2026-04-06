import * as DropdownPrimitive from '@radix-ui/react-dropdown-menu'
import type { ComponentProps } from 'react'

import { MenuItem } from '../Menu/MenuItem.tsx'

export function DropdownMenuItem({
  inset,
  ...props
}: ComponentProps<typeof DropdownPrimitive.Item> & { inset?: boolean }) {
  return (
    <MenuItem
      as={DropdownPrimitive.Item}
      data-slot="dropdown-menu-item"
      {...props}
    />
  )
}

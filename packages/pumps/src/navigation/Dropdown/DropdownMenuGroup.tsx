import * as DropdownPrimitive from '@radix-ui/react-dropdown-menu'
import type { ComponentProps } from 'react'

import { MenuGroup } from '../Menu/MenuGroup.tsx'

export function DropdownMenuGroup({
  className,
  ...props
}: ComponentProps<typeof DropdownPrimitive.Group>) {
  return (
    <MenuGroup
      as={DropdownPrimitive.Group}
      data-slot="dropdown-menu-group"
      {...props}
    />
  )
}

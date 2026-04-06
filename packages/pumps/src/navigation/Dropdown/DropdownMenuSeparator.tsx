import * as DropdownPrimitive from '@radix-ui/react-dropdown-menu'
import type { ComponentProps } from 'react'

import { MenuSeparator } from '../Menu/MenuSeparator.tsx'

export function DropdownMenuSeparator({
  className,
  ...props
}: ComponentProps<typeof DropdownPrimitive.Separator>) {
  return (
    <MenuSeparator
      as={DropdownPrimitive.Separator}
      data-slot="dropdown-menu-separator"
      {...props}
    />
  )
}

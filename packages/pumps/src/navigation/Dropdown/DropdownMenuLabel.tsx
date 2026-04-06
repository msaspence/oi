import * as DropdownPrimitive from '@radix-ui/react-dropdown-menu'
import type { ComponentProps } from 'react'

import { MenuLabel } from '../Menu/MenuLabel.tsx'

export function DropdownMenuLabel({
  className,
  inset,
  ...props
}: ComponentProps<typeof DropdownPrimitive.Label> & { inset?: boolean }) {
  return (
    <MenuLabel
      as={DropdownPrimitive.Label}
      data-slot="dropdown-menu-label"
      {...props}
    />
  )
}

import type { ComponentProps } from 'react'

import { Menu } from '../Menu/Menu.tsx'
import { DropdownContent } from './DropdownContent.tsx'

export function DropdownMenuContent({
  align,
  ...props
}: ComponentProps<typeof Menu> & {
  align?: ComponentProps<typeof DropdownContent>['align']
}) {
  return (
    <DropdownContent align={align}>
      <Menu {...props} />
    </DropdownContent>
  )
}

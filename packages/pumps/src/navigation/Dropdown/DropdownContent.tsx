import * as DropdownPrimitive from '@radix-ui/react-dropdown-menu'
import type { ComponentProps } from 'react'

import { usePortalContainer } from '@msaspence/client-context'
import { css } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

import { popoverAnimation } from '../../display/Popover.tsx'

export function DropdownContent({
  className,
  sideOffset = 8,
  align = 'start',
  ...props
}: Omit<ComponentProps<typeof DropdownPrimitive.Content>, 'className'> & {
  className?: SystemStyleObject
}) {
  const portalContainer = usePortalContainer()
  return (
    <DropdownPrimitive.Portal container={portalContainer}>
      <DropdownPrimitive.Content
        align={align}
        className={css(popoverAnimation, className)}
        data-slot="dropdown-content"
        sideOffset={sideOffset}
        {...props}
      >
        {props.children}
      </DropdownPrimitive.Content>
    </DropdownPrimitive.Portal>
  )
}

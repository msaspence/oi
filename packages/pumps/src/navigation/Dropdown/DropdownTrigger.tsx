import * as DropdownPrimitive from '@radix-ui/react-dropdown-menu'
import type { ComponentProps } from 'react'

import { css } from '@msaspence/styled-system/css'

export function DropdownTrigger(
  props: ComponentProps<typeof DropdownPrimitive.Trigger>,
) {
  return (
    <DropdownPrimitive.Trigger
      className={css({
        fontSize: 'medium',
        '&[data-state="open"] [data-slot="chevron"]': {
          transform: 'rotate(-90deg)',
        },
      })}
      data-slot="dropdown-trigger"
      {...props}
    />
  )
}

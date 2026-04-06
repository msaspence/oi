import * as HoverCardPrimitive from '@radix-ui/react-hover-card'
import type { ComponentProps } from 'react'

import { css } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

export function HoverCardTrigger({
  className,
  ...props
}: Omit<ComponentProps<typeof HoverCardPrimitive.Trigger>, 'className'> & {
  className?: SystemStyleObject
}) {
  return (
    <HoverCardPrimitive.Trigger
      className={css({ cursor: 'pointer' }, className)}
      {...props}
      data-slot="hover-card-trigger"
    />
  )
}

import * as CollapsiblePrimitive from '@radix-ui/react-collapsible'
import { ChevronDownIcon } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'

import { css } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

export function CollapsibleTrigger({
  append,
  className,
  children,
  ...props
}: Omit<
  ComponentProps<typeof CollapsiblePrimitive.CollapsibleTrigger>,
  'className'
> & { append?: ReactNode; className?: SystemStyleObject }) {
  return (
    <CollapsiblePrimitive.CollapsibleTrigger
      className={css(
        {
          display: 'flex',
          width: 'full',
          alignItems: 'center',
          justifyContent: 'space-between',
          containerType: 'inline-size',
          cursor: 'pointer',
          gap: 2,
          paddingX: 3,
          paddingY: 2,
        },
        className,
      )}
      data-slot="collapsible-trigger"
      {...props}
    >
      <div
        className={css({
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        })}
      >
        {children}
      </div>
      <div className={css({ display: 'flex', alignItems: 'center', gap: 2 })}>
        {append}
        <ChevronDownIcon
          className={css({
            width: 4,
            height: 4,
            flexShrink: 0,
            color: 'muted-foreground',
            transitionDuration: 'normal',
            transitionProperty: 'transform',
            '[data-state=open] &': { transform: 'rotate(180deg)' },
          })}
          data-slot="chevron"
        />
      </div>
    </CollapsiblePrimitive.CollapsibleTrigger>
  )
}

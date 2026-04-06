import * as CollapsiblePrimitive from '@radix-ui/react-collapsible'
import type { ComponentProps } from 'react'

import { css } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

export function CollapsibleSlide({
  children,
  className,
  ...props
}: Omit<
  ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent>,
  'className'
> & { className?: SystemStyleObject }) {
  return (
    <CollapsiblePrimitive.CollapsibleContent
      data-slot="collapsible-content"
      {...props}
      className={css(
        {
          display: 'block',
          overflow: 'hidden',
          height: 'var(--radix-collapsible-content-height)',
          opacity: 1,
          '&[data-state=closed]': {
            '--animation-exit-height': 0,
            '--animation-exit-opacity': 0,
            '--animation-exit-rotate': 0,
            '--animation-exit-scale': 1,
            '--animation-exit-translate-x': 0,
            '--animation-exit-translate-y': 0,
            animationStyle: 'exit',
          },
          '&[data-state=open]': {
            '--animation-enter-height': 0,
            '--animation-enter-opacity': 0,
            '--animation-enter-rotate': 0,
            '--animation-enter-scale': 1,
            '--animation-enter-translate-x': 0,
            '--animation-enter-translate-y': 0,
            animationStyle: 'enter',
          },
        },
        className,
      )}
    >
      {children}
    </CollapsiblePrimitive.CollapsibleContent>
  )
}

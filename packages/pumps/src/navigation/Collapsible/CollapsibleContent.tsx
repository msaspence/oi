import type * as CollapsiblePrimitive from '@radix-ui/react-collapsible'
import type { ComponentProps } from 'react'

import { css } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

import { CollapsibleSlide } from './CollapsibleSlide.tsx'

export function CollapsibleContent({
  children,
  className,
  ...props
}: Omit<
  ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent>,
  'className'
> & { className?: SystemStyleObject }) {
  const {
    paddingInline,
    paddingStart,
    paddingBlock,
    paddingEnd,
    paddingX,
    paddingY,
    paddingTop,
    paddingBottom,
    paddingLeft,
    paddingRight,
    ...otherStyles
  } = className || {}
  const paddingStyles = {
    paddingTop,
    paddingRight,
    paddingBlock,
    paddingBottom,
    paddingLeft,
    paddingEnd,
    paddingInline,
    paddingStart,
    paddingX,
    paddingY,
  }
  return (
    <CollapsibleSlide {...props} className={otherStyles}>
      <div className={css({ padding: 3, paddingTop: 1 }, paddingStyles)}>
        {children}
      </div>
    </CollapsibleSlide>
  )
}

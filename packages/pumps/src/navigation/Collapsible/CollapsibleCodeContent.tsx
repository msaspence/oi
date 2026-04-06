import type * as CollapsiblePrimitive from '@radix-ui/react-collapsible'
import type { ComponentProps } from 'react'

import { css } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

import { Code } from '../../debug/Code/Code.tsx'
import { CollapsibleSlide } from './CollapsibleSlide.tsx'

export function CollapsibleCodeContent({
  children,
  className,
  language,
  ...props
}: Omit<
  ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent>,
  'className' | 'children'
> & { children: string; className?: SystemStyleObject; language?: string }) {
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
      <div className={css({ padding: 2, paddingTop: 0 }, paddingStyles)}>
        <Code language={language} padded={false}>
          {children}
        </Code>
      </div>
    </CollapsibleSlide>
  )
}

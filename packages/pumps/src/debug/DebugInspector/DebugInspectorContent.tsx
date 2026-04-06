import type { ComponentProps } from 'react'

import { css } from '@msaspence/styled-system/css'

import { CollapsibleContent } from '../../navigation/Collapsible/CollapsibleContent.tsx'

export type DebugInspectorContentProps = ComponentProps<
  typeof CollapsibleContent
>

export function DebugInspectorContent({
  children,
  className,
  ...props
}: DebugInspectorContentProps) {
  return (
    <CollapsibleContent {...props}>
      <div
        className={css(
          { display: 'flex', flexDirection: 'column', gap: 5 },
          className,
        )}
      >
        {children}
      </div>
    </CollapsibleContent>
  )
}

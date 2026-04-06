import { BugIcon } from 'lucide-react'
import type { ComponentProps } from 'react'

import { css } from '@msaspence/styled-system/css'

import { CollapsibleTrigger } from '../../navigation/Collapsible/CollapsibleTrigger.tsx'
import { DebugInspectorStatusBadge } from './DebugInspectorStatusBadge.tsx'

export type DebugInspectorHeaderProps = ComponentProps<
  typeof CollapsibleTrigger
> & {
  badgeLabel?: string
  title?: string
  state: ComponentProps<typeof DebugInspectorStatusBadge>['state']
}

export function DebugInspectorHeader({
  badgeLabel,
  title,
  state,
  ...props
}: DebugInspectorHeaderProps) {
  return (
    <CollapsibleTrigger {...props}>
      <div className={css({ display: 'flex', alignItems: 'center', gap: 2 })}>
        <BugIcon
          className={css({
            width: 4,
            height: 4,
            flexShrink: 0,
            color: 'muted-foreground',
          })}
        />
        <div
          className={css({
            overflow: 'hidden',
            minWidth: 0,
            flexShrink: 1,
            fontSize: 'sm',
            fontWeight: 'medium',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          })}
        >
          {title}
        </div>
        <DebugInspectorStatusBadge label={badgeLabel} state={state} />
      </div>
    </CollapsibleTrigger>
  )
}

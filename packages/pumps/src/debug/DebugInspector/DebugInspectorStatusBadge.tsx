import {
  CircleCheckIcon,
  CircleQuestionMarkIcon,
  XCircleIcon,
} from 'lucide-react'
import type { ReactNode } from 'react'

import { css } from '@msaspence/styled-system/css'

import { Badge } from '../../states/Badge/Badge.tsx'
import { LoadingSpinner } from '../../states/LoadingSpinner/LoadingSpinner.tsx'
const statusLabels: Record<State, string> = {
  loading: 'Pending',
  approved: 'Responded',
  complete: 'Completed',
  pending: 'Awaiting Approval',
  error: 'Error',
  denied: 'Denied',
}

const iconBase = { height: 4, width: 4 } as const
export type State =
  | 'loading'
  | 'complete'
  | 'error'
  | 'pending'
  | 'approved'
  | 'denied'
const statusIcons: Record<State, ReactNode> = {
  loading: <LoadingSpinner size="xs" />,
  complete: (
    <CircleCheckIcon
      className={css({ ...iconBase, color: '{colors.green.600}' })}
    />
  ),
  error: (
    <XCircleIcon className={css({ ...iconBase, color: '{colors.red.600}' })} />
  ),
  pending: (
    <CircleQuestionMarkIcon
      className={css({ ...iconBase, color: '{colors.yellow.600}' })}
    />
  ),
  approved: (
    <CircleCheckIcon
      className={css({ ...iconBase, color: '{colors.blue.600}' })}
    />
  ),
  denied: (
    <XCircleIcon
      className={css({ ...iconBase, color: '{colors.orange.600}' })}
    />
  ),
}
export function DebugInspectorStatusBadge({
  label,
  state,
}: {
  label?: string
  state: State
}) {
  const labelText = label ?? statusLabels[state] ?? state
  const icon = statusIcons[state] ?? statusIcons['loading']
  return (
    <Badge variant="secondary">
      <div
        className={css({
          display: 'flex',
          overflow: 'hidden',
          flexShrink: 1,
          alignItems: 'center',
          borderRadius: 'full',
          fontSize: 'xs',
          gap: '1.5',
          textOverflow: 'ellipsis',
          textTransform: 'none',
          whiteSpace: 'nowrap',
        })}
      >
        {icon}
        <span data-slot="DebugInspectorStatusBadge-label">{labelText}</span>
      </div>
    </Badge>
  )
}

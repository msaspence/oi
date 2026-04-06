import type { DynamicToolUIPart, ToolUIPart } from 'ai'
import { sentenceCase } from 'change-case'
import { cx } from 'class-variance-authority'
import { CircleCheckIcon, CircleXIcon } from 'lucide-react'
import type { ComponentType, ReactNode } from 'react'

import { Debug } from '@msaspence/pumps'
import { css } from '@msaspence/styled-system/css'

import { ToolDebug } from './ToolDebug/ToolDebug.tsx'
import { ToolStatus } from './ToolStatus.tsx'

const COLORS = {
  'input-streaming': 'default',
  'input-available': 'default',
  'output-available': 'success',
  'output-error': 'error',
} as const

const LABELS = {
  'input-streaming': 'Pending...',
  'input-available': 'Pending...',
  'output-available': 'Complete',
  'output-error': 'Error',
} as const

const ICONS = {
  'input-streaming': null,
  'input-available': null,
  'output-available': <CircleCheckIcon />,
  'output-error': <CircleXIcon />,
}

export function Tool({
  SuccessComponent,
  ErrorComponent,
  ChildComponent,
  className,
  part,
  labels,
}: {
  SuccessComponent?: ComponentType<{ part: ToolUIPart | DynamicToolUIPart }>
  ErrorComponent?: ComponentType<{ part: ToolUIPart | DynamicToolUIPart }>
  ChildComponent?: ComponentType<{ part: ToolUIPart | DynamicToolUIPart }>
  className?: string
  part: ToolUIPart | DynamicToolUIPart
  labels?: Partial<Record<ToolUIPart['state'], ReactNode>>
}) {
  const { state, type } = part
  const isLoading = state === 'input-streaming' || state === 'input-available'
  const toolName = sentenceCase(type.replace('tool-', '').replace(/-/g, ' '))
  const label = labels?.[state] ?? `${toolName} ${LABELS[state]}`
  return (
    <div className={css({ display: 'flex', flexDirection: 'column', gap: 3 })}>
      <div
        className={cx(
          css({
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
            marginTop: '-0.5',
          }),
          className,
        )}
      >
        {state === 'output-available' && SuccessComponent ? (
          <SuccessComponent part={part} />
        ) : state === 'output-error' && ErrorComponent ? (
          <ErrorComponent part={part} />
        ) : (
          <ToolStatus
            color={COLORS[state]}
            icon={ICONS[state]}
            isLoading={isLoading}
          >
            {label}
          </ToolStatus>
        )}

        <div
          className={css({
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
            paddingLeft: '38px',
          })}
        >
          {ChildComponent && (
            <div className={css({ marginTop: 2, marginBottom: 1 })}>
              <ChildComponent part={part} />
            </div>
          )}
          <Debug>
            <ToolDebug className={css.raw({ marginTop: 2 })} part={part} />
          </Debug>
        </div>
      </div>
    </div>
  )
}

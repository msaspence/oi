import type { DynamicToolUIPart, ToolUIPart } from 'ai'
import { sentenceCase } from 'change-case'
import type { ComponentProps } from 'react'

import {
  DebugInspectorCollapsible,
  DebugInspectorContent,
  DebugInspectorData,
  DebugInspectorHeader,
  DebugLabel,
} from '@msaspence/pumps'
import { css } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

const STATE_MAP: Record<
  (ToolUIPart | DynamicToolUIPart)['state'],
  ComponentProps<typeof DebugInspectorHeader>['state']
> = {
  'input-streaming': 'loading',
  'input-available': 'loading',
  'output-available': 'complete',
  'output-error': 'error',
}
export function ToolDebug({
  className,
  part: { state, type, input, output: outputWithExecutionTime, errorText },
}: {
  className?: SystemStyleObject
  part: ToolUIPart | DynamicToolUIPart
}) {
  const toolName = sentenceCase(type.split('-').slice(1).join(' '))

  const { executionTime, ...output } = (outputWithExecutionTime ?? {}) as {
    executionTime?: number
  }
  return (
    <DebugInspectorCollapsible className={className}>
      <DebugInspectorHeader state={STATE_MAP[state]} title={toolName} />
      <DebugInspectorContent>
        {executionTime && (
          <div>
            <DebugLabel>Executed in:</DebugLabel>{' '}
            <span className={css({ fontWeight: 'bold' })}>
              {executionTime}ms
            </span>
          </div>
        )}
        {errorText && (
          <DebugInspectorData
            color="destructive"
            data={errorText}
            label="Error"
            language={false}
          />
        )}
        {input ? <DebugInspectorData data={input} label="Input:" /> : null}
        {output ? <DebugInspectorData data={output} label="Output:" /> : null}
      </DebugInspectorContent>
    </DebugInspectorCollapsible>
  )
}

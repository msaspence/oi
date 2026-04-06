import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

import { Code } from '../Code/index.ts'
import { DebugLabel } from '../DebugLabel/DebugLabel.tsx'

export type DebugInspectorDataProps = ComponentProps<'div'> & {
  color?: 'default' | 'destructive'
  data: unknown
  label?: string
  language?: string | false
}

export function DebugInspectorData({
  color,
  className,
  data,
  label,
  language: languageProp = 'json',
  ...props
}: DebugInspectorDataProps) {
  const language =
    languageProp === false
      ? false
      : typeof data === 'string'
        ? 'plaintext'
        : languageProp
  if (data === null || data === undefined) return null
  return (
    <div
      className={cx(
        css({
          display: 'flex',
          overflow: 'hidden',
          flexDirection: 'column',
          gap: 2,
        }),
        className,
      )}
      {...props}
    >
      {label && <DebugLabel>{label}</DebugLabel>}
      <div className={css({ borderRadius: 'md', backgroundColor: 'muted/50' })}>
        <Code color={color} language={language}>
          {formatData(data)}
        </Code>
      </div>
    </div>
  )
}

function formatData(data: unknown): string {
  if (typeof data === 'string' && data) {
    return data
  } else {
    return JSON.stringify(data, null, 2)
  }
}

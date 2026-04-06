import type { ReactNode } from 'react'

import { cva, cx } from '@msaspence/styled-system/css'
import { hasProperty } from '@msaspence/types'

import { KeyValueListKey } from './KeyValueListKey.tsx'
import { KeyValueListRow } from './KeyValueListRow.tsx'
import { KeyValueListValue } from './KeyValueListValue.tsx'

export function KeyValueList(
  props: { className?: string; variant?: 'default' | 'compact' | 'dotted' } & (
    | {
        values:
          | Record<string, ReactNode>
          | Array<Readonly<[ReactNode, ReactNode]>>
      }
    | { children: ReactNode }
  ),
) {
  const { className } = props
  const values = hasProperty(props, 'values') && props.values
  const valueEntries =
    values && (Array.isArray(values) ? values : Object.entries(values))
  return (
    <div className={cx(styles({ variant: props.variant }), className)}>
      {valueEntries &&
        valueEntries.map(([key, value], index) => (
          <KeyValueListRow
            key={typeof key === 'string' ? key : index}
            variant={props.variant}
          >
            <KeyValueListKey variant={props.variant}>{key}</KeyValueListKey>

            <KeyValueListValue variant={props.variant}>
              {Array.isArray(value)
                ? value.map((item, index) => <div key={index}>{item}</div>)
                : value}
            </KeyValueListValue>
          </KeyValueListRow>
        ))}
      {hasProperty(props, 'children') && props.children}
    </div>
  )
}

const styles = cva({
  base: { width: 'full', borderColor: 'border', borderTop: '1px solid' },
  variants: {
    variant: { default: {}, compact: {}, dotted: { borderTop: '0px dashed' } },
  },
})

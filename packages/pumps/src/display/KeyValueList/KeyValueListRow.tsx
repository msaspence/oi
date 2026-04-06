import type { ReactNode } from 'react'

import { cva, cx } from '@msaspence/styled-system/css'

export function KeyValueListRow({
  className,
  children,
  variant,
}: {
  className?: string
  children: ReactNode
  variant?: 'default' | 'compact' | 'dotted'
}) {
  return (
    <div
      className={cx(
        styles({ variant }),

        className,
      )}
    >
      {children}
    </div>
  )
}
const styles = cva({
  base: {
    display: 'flex',
    justifyContent: 'space-between',
    borderColor: 'border',

    gap: '4',
  },
  variants: {
    variant: {
      default: { borderBottom: '1px solid' },
      compact: { borderBottom: '1px solid' },
      dotted: { borderBottom: '1px dashed' },
    },
  },
})

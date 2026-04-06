import type { ReactNode } from 'react'

import { cva, cx } from '@msaspence/styled-system/css'

const styles = cva({
  base: { borderColor: 'border', fontWeight: 'bold', textAlign: 'right' },
  variants: {
    variant: {
      default: { padding: 2 },
      compact: { padding: 1 },
      dotted: { padding: 0 },
    },
  },
  defaultVariants: { variant: 'default' },
})
export function KeyValueListValue({
  className,
  children,
  variant,
}: {
  className?: string
  children: ReactNode
  variant?: 'default' | 'compact' | 'dotted'
}) {
  return <div className={cx(styles({ variant }), className)}>{children}</div>
}

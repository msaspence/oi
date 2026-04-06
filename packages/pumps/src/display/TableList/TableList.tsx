import type { ReactNode } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function TableList({
  children,
  className,
}: {
  children?: ReactNode
  className?: string
}) {
  return (
    <div
      className={cx(
        css({ border: '1px solid', borderColor: 'border', borderRadius: 'md' }),
        className,
      )}
    >
      {children}
    </div>
  )
}

import type { ReactNode } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function TableListRow({
  children,
  className,
}: {
  children?: ReactNode
  className?: string
}) {
  return (
    <div
      className={cx(
        css({
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 3,
          borderColor: 'border',
          borderBottom: '1px solid',
          gap: 3,
          '&:last-child': { borderBottom: 'none' },
        }),
        className,
      )}
      data-component="TableListRow"
    >
      {children}
    </div>
  )
}

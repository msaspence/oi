import type { ReactNode } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function TableListHeader({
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
          width: 'full',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderColor: 'border',
          borderTopRadius: 'md',
          borderBottom: '1px solid',
          backgroundColor: 'muted',
          paddingX: 3,
          paddingY: 2,
        }),
        className,
      )}
    >
      {children}
    </div>
  )
}

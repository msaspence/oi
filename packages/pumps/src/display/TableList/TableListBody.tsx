import type { ReactNode } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function TableListBody({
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
          // Empty object for future styles
        }),
        className,
      )}
    >
      {children}
    </div>
  )
}

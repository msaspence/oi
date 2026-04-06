import type { ReactNode } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function FormActions({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cx(
        css({
          display: 'flex',
          justifyContent: 'flex-end',
          marginTop: 6,
          gap: 3,
          '[data-component="DialogFooter"] &': { marginTop: 0 },
        }),
        className,
      )}
    >
      {children}
    </div>
  )
}

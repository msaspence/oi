import type { ReactNode } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function SubFields({
  children,
  className,
}: {
  children?: ReactNode
  className?: string
}) {
  if (!children) return null
  return (
    <div
      className={cx(
        css({
          marginTop: 2,
          marginLeft: 4,
          '& [data-component=Field]': { marginBottom: 2 },
        }),
        className,
      )}
      data-component="SubFields"
      data-slot="sub-fields"
    >
      {children}
    </div>
  )
}

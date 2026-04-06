import type { ElementType, HTMLAttributes } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function MenuSeparator({
  as,
  className,
  ...props
}: Omit<HTMLAttributes<HTMLElement>, 'as'> & { as?: ElementType }) {
  const As = as ?? 'div'
  return (
    <As
      className={cx(
        css({
          width: '100%',
          height: '1px',
          backgroundColor: 'border',
          marginY: '2',
        }),
        className,
      )}
      data-slot="menu-separator"
      role="separator"
      {...props}
    />
  )
}

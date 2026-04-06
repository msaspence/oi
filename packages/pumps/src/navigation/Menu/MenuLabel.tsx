import type { ElementType, HTMLAttributes } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

type MenuLabelProps = {
  as?: ElementType
  inset?: boolean
} & HTMLAttributes<HTMLElement>

export function MenuLabel({ as, className, inset, ...props }: MenuLabelProps) {
  const As = as ?? 'div'
  return (
    <As
      className={cx(
        css({
          color: 'muted-foreground',
          fontSize: 'xs',
          fontWeight: '600',
          letterSpacing: '0.05em',
          paddingX: '4',
          paddingY: '1.5',
          textTransform: 'uppercase',
        }),
        className,
      )}
      data-slot="menu-label"
      {...props}
    />
  )
}

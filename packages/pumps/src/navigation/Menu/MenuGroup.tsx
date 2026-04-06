import type { ElementType, HTMLAttributes } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

const menuGroupStyle = css({ position: 'relative' })

export function MenuGroup({
  as,
  className,
  ...props
}: Omit<HTMLAttributes<HTMLElement>, 'as'> & { as?: ElementType }) {
  const As = as ?? 'div'
  return (
    <As
      className={cx(menuGroupStyle, className)}
      data-slot="menu-group"
      {...props}
    />
  )
}

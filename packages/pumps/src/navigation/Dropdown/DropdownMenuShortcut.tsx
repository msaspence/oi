import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

const dropdownMenuShortcutStyle = css({
  paddingLeft: '4',
  marginLeft: 'auto',
  fontSize: 'xs',
  letterSpacing: 'wide',
})

export function DropdownMenuShortcut({
  className,
  ...props
}: ComponentProps<'span'>) {
  return (
    <span
      className={cx(dropdownMenuShortcutStyle, className)}
      data-slot="dropdown-menu-shortcut"
      {...props}
    />
  )
}

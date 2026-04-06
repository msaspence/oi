import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function InputGroupInput({
  className,
  ...props
}: ComponentProps<'input'>) {
  return (
    <input
      className={cx(
        css({
          display: 'flex',
          width: 'full',
          flex: 1,
          flexGrow: 1,
          border: '0',
          borderRadius: 'none',
          background: 'transparent',
          boxShadow: 'none',
          fontSize: 'sm',

          paddingX: 2.5,
          paddingY: 2,
          _dark: { background: 'transparent' },
          _focusVisible: { ringWidth: '0' },
        }),
        className,
      )}
      data-slot="input-group-control"
      {...props}
    />
  )
}

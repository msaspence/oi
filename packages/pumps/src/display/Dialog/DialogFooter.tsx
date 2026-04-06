import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function DialogFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cx(
        css({
          position: 'sticky',
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          paddingBottom: 3,
          borderColor: 'border',
          borderTop: '1px solid',
          borderBottomRadius: 'lg',
          backgroundColor: 'background',
          gap: 3,
          marginX: '-6',
          paddingX: 6,
          paddingY: 3,
        }),
        className,
      )}
      data-component="DialogFooter"
      data-slot="dialog-footer"
      {...props}
    />
  )
}

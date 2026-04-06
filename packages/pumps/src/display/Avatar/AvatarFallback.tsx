import { Fallback } from '@radix-ui/react-avatar'
import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function AvatarFallback({
  className,
  ...props
}: ComponentProps<typeof Fallback>) {
  return (
    <Fallback
      className={cx(
        css({
          display: 'flex',
          width: 'full',
          height: 'full',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 'full',
          backgroundColor: 'muted',
        }),
        className,
      )}
      data-slot="avatar-fallback"
      {...props}
    />
  )
}

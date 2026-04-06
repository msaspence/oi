import type { ComponentProps } from 'react'

import { Button } from '@msaspence/pumps'
import { css } from '@msaspence/styled-system/css'

export type MessageActionProps = ComponentProps<typeof Button> & {
  label?: string
}

export function MessageAction({
  label,
  variant = 'ghost',
  size = 'xs',
  ...props
}: MessageActionProps) {
  return (
    <Button
      aria-label={label}
      className={css({ color: 'muted-foreground' })}
      size={size}
      type="button"
      variant={variant}
      {...props}
    />
  )
}

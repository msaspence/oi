import type { ChatStatus } from 'ai'
import { CornerDownLeftIcon, SquareIcon } from 'lucide-react'
import type { ComponentProps } from 'react'

import { InputGroupButton } from '@msaspence/pumps'
import { css, cx } from '@msaspence/styled-system/css'

export type PromptInputSubmitProps = ComponentProps<typeof InputGroupButton> & {
  status?: ChatStatus
  onStop?: ComponentProps<typeof InputGroupButton>['onClick']
}

export function PromptInputSubmit({
  className,
  variant = 'solid',
  size = 'sm',
  status,
  onClick,
  onStop,
  children,
  ...props
}: PromptInputSubmitProps) {
  let Icon = <CornerDownLeftIcon className={css({ width: 4, height: 4 })} />

  if (status === 'streaming') {
    Icon = <SquareIcon className={css({ width: 4, height: 4 })} />
  }

  return (
    <InputGroupButton
      aria-label="Submit"
      className={cx(css({ marginLeft: 'auto' }), className)}
      disabled={status === 'submitted'}
      icon={Icon}
      isLoading={status === 'submitted'}
      onClick={(event) => {
        if (status === 'streaming') onStop?.(event)
        onClick?.(event)
      }}
      size={size}
      type="submit"
      variant={variant}
      {...props}
    >
      {children}
    </InputGroupButton>
  )
}

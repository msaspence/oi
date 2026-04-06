import type { ComponentProps } from 'react'

import { Button } from '@msaspence/pumps'
import { css, cx } from '@msaspence/styled-system/css'

export type SuggestionProps = Omit<ComponentProps<typeof Button>, 'onClick'> & {
  onClick?: (suggestion: string) => void
  suggestion: string
}

export function Suggestion({
  children,
  className,
  onClick,
  size = 'sm',
  suggestion,
  variant = 'outline',
  ...props
}: SuggestionProps) {
  function handleClick() {
    onClick?.(suggestion)
  }

  return (
    <Button
      className={cx(
        css({
          overflow: 'hidden',
          maxWidth: 'full',
          cursor: 'pointer',
          paddingX: 4,
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }),
        className,
      )}
      onClick={handleClick}
      rounded
      size={size}
      type="button"
      variant={variant}
      {...props}
    >
      {children || suggestion}
    </Button>
  )
}

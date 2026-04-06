import { Slot } from '@radix-ui/react-slot'
import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function ButtonGroupText({
  className,
  asChild = false,
  ...props
}: ComponentProps<'div'> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : 'div'

  return (
    <Comp
      className={cx(
        css({
          display: 'flex',
          alignItems: 'center',
          fontSize: 'sm',
          fontWeight: 'medium',
          gap: 2,
          paddingX: 4,
          '& svg': { pointerEvents: 'none' },
          '& svg:not([class*="size-"])': { width: 4, height: 4 },
        }),
        className,
      )}
      {...props}
    />
  )
}

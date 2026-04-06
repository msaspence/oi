import * as SeparatorPrimitive from '@radix-ui/react-separator'
import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

function Separator({
  className,
  orientation = 'horizontal',
  decorative = true,
  ...props
}: ComponentProps<typeof SeparatorPrimitive.Root>) {
  return (
    <SeparatorPrimitive.Root
      className={cx(
        css({
          flexShrink: 0,
          backgroundColor: 'border',
          '&[data-orientation=horizontal]': { width: 'full', height: '1px' },
          '&[data-orientation=vertical]': { width: '1px', height: 'full' },
        }),
        className,
      )}
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      {...props}
    />
  )
}

export { Separator }

import { type ComponentProps } from 'react'

import { css } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

export function CardHeader({
  className,
  ...props
}: Omit<ComponentProps<'div'>, 'className'> & {
  className?: SystemStyleObject
}) {
  return (
    <div
      className={css(
        {
          display: 'grid',
          alignItems: 'start',
          columnGap: 4,
          containerName: 'card-header',
          containerType: 'inline-size',
          gridAutoRows: 'min-content',
          gridTemplateRows: 'auto auto',
          paddingX: 4,
          '& .border-b': { paddingBottom: 4 },
          '&:has([data-slot="card-action"])': {
            gridTemplateColumns: '1fr auto',
          },
        },
        className,
      )}
      data-slot="card-header"
      {...props}
    />
  )
}

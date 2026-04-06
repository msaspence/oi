import { type ComponentProps } from 'react'

import { css, cva } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

const cardContentStyles = cva({
  base: { paddingInline: 4 },
  variants: {
    separated: {
      true: {
        borderColor: 'border',
        borderBottom: '1px solid',
        paddingBlock: 4,
        '&:last-child': { borderBottom: 'none' },
      },
    },
  },
})

export function CardContent({
  className,
  separated = false,
  ...props
}: Omit<ComponentProps<'div'>, 'className'> & {
  className?: SystemStyleObject
  separated?: boolean
}) {
  return (
    <div
      className={css(cardContentStyles.raw({ separated }), className)}
      data-slot="card-content"
      {...props}
    />
  )
}

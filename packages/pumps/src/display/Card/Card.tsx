import { type ComponentProps } from 'react'

import { css, cva } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

export function Card({
  className,
  shadow = false,
  ...props
}: Omit<ComponentProps<'div'>, 'className'> & {
  className?: SystemStyleObject
  shadow?: boolean
}) {
  return (
    <div
      className={css(styles.raw({ shadow }), className)}
      data-slot="card"
      {...props}
    />
  )
}

const styles = cva({
  base: {
    display: 'flex',
    flexDirection: 'column',
    borderRadius: 'xl',
    backgroundColor: 'card',
    gap: 2,
    paddingBlockEnd: 4,
    paddingBlockStart: 4,
  },
  variants: { shadow: { true: { boxShadow: '0 0 10px rgba(0, 0, 0, 0.2)' } } },
})

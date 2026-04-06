import type { ComponentProps } from 'react'
import { Streamdown } from 'streamdown'

import { css, cx } from '@msaspence/styled-system/css'

export function Markdown({
  className,
  ...props
}: ComponentProps<typeof Streamdown>) {
  return (
    <Streamdown
      className={cx(
        css({
          width: 'full',
          height: 'full',
          '& > :first-child': { marginTop: 0 },
          '& > :last-child': { marginBottom: 0 },
          '& ol, & ul': { paddingLeft: 4 },
        }),
        className,
      )}
      {...props}
    />
  )
}

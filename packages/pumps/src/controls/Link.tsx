import type { ComponentProps } from 'react'
import { Link as ReactRouterLink } from 'react-router'

import { css, cx } from '@msaspence/styled-system/css'

export function Link({
  className,
  ...props
}: ComponentProps<typeof ReactRouterLink>) {
  return (
    <ReactRouterLink
      {...props}
      className={cx(
        css({ textDecoration: 'underline', textUnderlineOffset: '2px' }),
        className,
      )}
    >
      {props.children}
    </ReactRouterLink>
  )
}

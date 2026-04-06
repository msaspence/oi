import type { ReactNode } from 'react'
import { merge } from 'ts-deepmerge'

import { css } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

import { Typography } from '../../display/Typography.tsx'

export function DebugLabel({
  className,
  children,
}: {
  className?: SystemStyleObject
  children: ReactNode
}) {
  return (
    <Typography
      as="div"
      className={merge(
        css.raw({
          color: 'muted-foreground',
          fontSize: 'xs',
          marginBottom: 1.5,
          fontWeight: 'medium',
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
        }),
        className ?? {},
      )}
    >
      {children}
    </Typography>
  )
}

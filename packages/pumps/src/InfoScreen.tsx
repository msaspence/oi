import type { ReactNode } from 'react'

import { css, cva } from '@msaspence/styled-system/css'

import { Typography } from './display/Typography.tsx'

const styles = cva({
  base: { maxWidth: '500px', padding: 4, marginTop: 8, marginX: 'auto' },
  variants: {
    variant: {
      default: { '[role=dialog] &': { padding: 0, margin: 0 } },
      card: {
        paddingTop: 3,
        paddingBottom: 6,
        borderWidth: '3px',
        borderStyle: 'solid',
        borderRadius: 'md',
        boxShadow: 'md',
        paddingX: 6,
      },
    },
    color: {
      warning: {
        borderColor: '{colors.yellow.500}',
        backgroundColor: '{colors.amber.100}',
      },
    },
  },
})

export function InfoScreen({
  children,
  color,
  title,
  description,
  variant,
}: {
  children?: ReactNode
  title?: ReactNode
  description?: string
  variant?: 'default' | 'card'
  color?: 'warning'
}) {
  return (
    <div className={styles({ color, variant })}>
      {title && (
        <Typography as="h1" variant="pageHeading">
          {title}
        </Typography>
      )}
      {description && <p className={css({ marginTop: 4 })}>{description}</p>}
      {children ? (
        <div className={css({ marginTop: 8 })}>{children}</div>
      ) : null}
    </div>
  )
}

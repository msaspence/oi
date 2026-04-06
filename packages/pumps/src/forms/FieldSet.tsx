import type { ReactNode } from 'react'

import { css, cva, cx } from '@msaspence/styled-system/css'

const formFieldsStyles = cva({
  base: {
    '& [data-component=Field]': { marginBottom: 5 },
    '& [data-component=Field]:last-child': { marginBottom: 0 },
  },
  variants: {
    variant: {
      default: {},
      collapsed: { '& [data-component=Field]': { marginBottom: 1 } },
      expanded: { '& [data-component=Field]': { marginBottom: 8 } },
    },
  },
})

export function FieldSet({
  children,
  className,
  label,
  variant = 'default',
}: {
  children: ReactNode
  className?: string
  label?: ReactNode
  variant?: 'default' | 'collapsed' | 'expanded'
}) {
  return (
    <fieldset className={cx(formFieldsStyles({ variant }), className)}>
      {label && (
        <legend
          className={css({
            width: 'full',
            marginBottom: '2',
            fontWeight: 'bold',
            lineHeight: 1,
          })}
        >
          {label}
        </legend>
      )}
      {children}
    </fieldset>
  )
}

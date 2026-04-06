import type { ReactNode } from 'react'

import {
  css,
  cva,
  cx,
  type RecipeVariantProps,
} from '@msaspence/styled-system/css'

const alertVariants = cva({
  base: {
    position: 'relative',
    display: 'grid',
    width: 'full',
    alignItems: 'start',
    border: '1px solid',
    borderColor: 'border',
    borderRadius: 'lg',
    fontSize: 'sm',
    gap: '0.5',
    gridTemplateColumns: '0 1fr',
    paddingX: '4',
    paddingY: '3',
    '& > svg': {
      width: '4',
      height: '4',
      color: 'current',
      transform: 'translateY(0.125rem)',
    },
    '&:has(> svg)': {
      columnGap: '3',
      gridTemplateColumns: 'calc(var(--spacing)*4) 1fr',
    },
  },
  variants: {
    variant: {
      default: { backgroundColor: 'card' },
      destructive: {
        borderColor: 'destructive/20',
        backgroundColor: 'card',
        color: 'destructive',
        '& *[data-slot=alert-description]': { color: 'destructive/90' },
        '& > svg': { color: 'current' },
      },
    },
  },
  defaultVariants: { variant: 'default' },
})

export function Alert({
  children,
  className,
  variant,
  icon,
  ...props
}: React.ComponentProps<'div'> &
  RecipeVariantProps<typeof alertVariants> & { icon?: ReactNode }) {
  return (
    <div
      className={cx(alertVariants({ variant }), className)}
      data-slot="alert"
      role="alert"
      {...props}
    >
      {icon}
      {children}
    </div>
  )
}

export function AlertTitle({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      className={cx(
        css({
          overflow: 'hidden',
          minHeight: '4',
          fontWeight: 'semibold',
          gridColumnStart: '2',
          letterSpacing: 'tight',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }),
        className,
      )}
      data-slot="alert-title"
      {...props}
    />
  )
}

export function AlertDescription({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      className={cx(
        css({
          display: 'grid',
          fontSize: 'sm',
          gap: '1',
          gridColumnStart: '2',
          justifyItems: 'start',
          '& p': { lineHeight: 'relaxed' },
        }),
        className,
      )}
      data-slot="alert-description"
      {...props}
    />
  )
}

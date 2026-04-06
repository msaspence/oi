import type { ComponentProps } from 'react'

import { cva, cx, type RecipeVariantProps } from '@msaspence/styled-system/css'

const inputGroupAddonVariants = cva({
  base: {
    display: 'flex',
    height: 'auto',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'muted-foreground',
    cursor: 'text',
    fontSize: 'sm',
    fontWeight: 'medium',
    gap: 1,
    paddingY: 1.5,
    userSelect: 'none',
    '[data-disabled=true] &': { opacity: '0.5' },
    '& > kbd': { borderRadius: 'calc(var(--radii-md) - 5px)' },
    '& > svg:not([class*="size-"])': { width: '4', height: '4' },
  },
  variants: {
    align: {
      'inline-start': {
        order: '-1',
        paddingLeft: 2.5,
        '&:has(> button)': { marginLeft: '-0.45rem' },
      },
      'inline-end': {
        order: '9999',
        paddingRight: 2.5,
        '&:has(> button)': { marginRight: '-0.45rem' },
      },
      'block-start': {
        width: 'full',
        justifyContent: 'start',
        order: '-1',
        paddingTop: 1,
        paddingBottom: 1,
        borderBottom: '1px solid {colors.input}',
        '.group\\/input-group:has(> input) &': { paddingTop: 2 },
        paddingX: 1,
        '&.border-b': { paddingBottom: 3 },
      },
      'block-end': {
        width: 'full',
        justifyContent: 'start',
        order: '9999',
        paddingTop: 1,
        paddingBottom: 1,
        borderTop: '1px solid {colors.input}',
        '.group\\/input-group:has(> input) &': { paddingBottom: 2 },
        paddingX: 1,
        '&.border-t': { paddingTop: 3 },
      },
    },
  },
  defaultVariants: { align: 'inline-start' },
})

export function InputGroupAddon({
  className,
  align = 'inline-start',
  ...props
}: ComponentProps<'div'> & RecipeVariantProps<typeof inputGroupAddonVariants>) {
  return (
    <div
      className={cx(inputGroupAddonVariants({ align }), className)}
      data-align={align}
      data-slot="input-group-addon"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('button')) {
          return
        }
        e.currentTarget.parentElement?.querySelector('input')?.focus()
      }}
      role="group"
      {...props}
    />
  )
}

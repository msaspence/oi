import { Slot } from '@radix-ui/react-slot'
import type { VariantProps } from 'class-variance-authority'

import { cva, cx } from '@msaspence/styled-system/css'

const badgeVariants = cva({
  base: {
    display: 'flex',
    overflow: 'hidden',
    width: 'fit-content',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'border',
    borderRadius: 'full',
    fontSize: 'xs',
    fontWeight: 'medium',
    gap: 1,
    paddingX: 2,
    paddingY: 0.5,
    transitionProperty: 'color, box-shadow',
    whiteSpace: 'nowrap',
    _dark: { '&[aria-invalid=true]': { ringColor: 'destructive/40' } },
    _focusVisible: {
      borderColor: 'ring',
      ringColor: 'ring/50',
      ringWidth: '3px',
    },
    '& > svg': { width: '3', height: '3', pointerEvents: 'none' },
    '&[aria-invalid=true]': {
      borderColor: 'destructive',
      ringColor: 'destructive/20',
    },
  },
  variants: {
    variant: {
      default: {
        borderColor: 'transparent',
        backgroundColor: 'primary',
        color: 'primary-foreground',
        _hover: { backgroundColor: 'primary/90' },
      },
      secondary: {
        borderColor: 'transparent',
        backgroundColor: 'secondary',
        color: 'secondary-foreground',
        _hover: { backgroundColor: 'secondary/90' },
      },
      destructive: {
        borderColor: 'transparent',
        backgroundColor: 'destructive',
        color: 'white',
        _dark: { backgroundColor: 'destructive/60' },
        _focusVisible: {
          borderColor: 'ring',
          ringColor: 'destructive/20',
          ringWidth: '3px',
          _dark: { ringColor: 'destructive/40' },
        },
        _hover: { backgroundColor: 'destructive/90' },
      },
      outline: {
        color: 'foreground',
        _hover: { backgroundColor: 'accent', color: 'accent-foreground' },
      },
    },
  },
  defaultVariants: { variant: 'default' },
})

export function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<'span'> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : 'span'

  return (
    <Comp
      className={cx(badgeVariants({ variant }), className)}
      data-slot="badge"
      {...props}
    />
  )
}

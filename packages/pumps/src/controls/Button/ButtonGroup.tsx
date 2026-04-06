import type { RecipeVariantProps } from '@msaspence/styled-system/css'
import { cva } from '@msaspence/styled-system/css'
import { cx } from '@msaspence/styled-system/css'

const buttonGroupVariants = cva({
  base: {
    display: 'flex',
    width: 'fit-content',
    alignItems: 'stretch',
    '& .Button': {
      '&.Variant-destructive, &.Variant-default, &.Variant-secondary, &.Variant-constructive':
        {
          borderRight: '1px solid rgba(256,256,256, 0.5)',
          '&:last-child': { borderRight: 'none' },
        },
      '&.Variant-ghost': {
        borderRadius: 'md',
        marginRight: '1',
        '&:last-child': { marginRight: '0' },
      },
      '&.Variant-secondary': { borderColor: 'border' },
    },
    "& > [data-slot='select-trigger']:not([class*='w-'])": {
      width: 'fit-content',
    },
    '& > *': { _focusVisible: { position: 'relative', zIndex: '10' } },
    '& > input': { flex: '1' },
    "&:has(> [data-slot='button-group'])": {
      gap: '2',
      // Restore border radius for direct children (buttons) when nested group is present
      "& > *:not([data-slot='button-group'])": {
        borderRadius: 'md',
        '&.Variant-destructive, &.Variant-default, &.Variant-secondary, &.Variant-constructive':
          { border: 'none' },
      },
    },
    "&:has(select[aria-hidden='true']:last-child)": {
      "& > [data-slot='select-trigger']:last-of-type": {
        borderBottomRightRadius: 'md',
        borderTopRightRadius: 'md',
      },
    },
  },
  variants: {
    orientation: {
      horizontal: {
        '& > *:not(:first-child)': {
          borderBottomLeftRadius: '0',
          borderTopLeftRadius: '0',
        },
        '& > *:not(:last-child)': {
          borderBottomRightRadius: '0',
          borderTopRightRadius: '0',
          '&.Variant-outline': { marginRight: '-1px' },
        },
      },
      vertical: {
        flexDirection: 'column',
        '& .Button': {
          '&.Variant-ghost': { marginRight: '0', marginBottom: '1' },
        },
        '& .Button.Variant-destructive, & .Button.Variant-default, & .Button.Variant-secondary, & .Button.Variant-constructive':
          {
            borderRight: 'none',
            borderBottom: '1px solid rgba(255,255,255, 0.5)',
            '&:last-child': { borderBottom: 'none' },
          },
        '& > *:not(:first-child)': {
          borderTopLeftRadius: '0',
          borderTopRightRadius: '0',
          '&.Variant-outline': { marginTop: '-1px' },
        },
        '& > *:not(:last-child)': {
          borderBottomLeftRadius: '0',
          borderBottomRightRadius: '0',
        },
      },
    },
  },
  defaultVariants: { orientation: 'horizontal' },
})

function ButtonGroup({
  className,
  orientation,
  ...props
}: React.ComponentProps<'div'> &
  RecipeVariantProps<typeof buttonGroupVariants>) {
  return (
    <div
      className={cx(buttonGroupVariants({ orientation }), className)}
      data-orientation={orientation}
      data-slot="button-group"
      role="group"
      {...props}
    />
  )
}

export { ButtonGroup, buttonGroupVariants }

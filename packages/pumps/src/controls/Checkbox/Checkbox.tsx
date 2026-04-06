import * as CheckboxPrimitive from '@radix-ui/react-checkbox'
import { CheckIcon, MinusIcon, XIcon } from 'lucide-react'
import type { ComponentProps } from 'react'

import { css, cva, cx } from '@msaspence/styled-system/css'

/**
 * A checkbox control that allows users to toggle between checked, unchecked, and indeterminate states.
 *
 * Built on top of Radix UI Checkbox primitive, providing accessible keyboard navigation and ARIA attributes.
 *
 * @example
 * ```tsx
 * <Checkbox defaultChecked onChange={(e) => console.log(e.target.checked)} />
 * ```
 *
 * @example
 * With label
 * ```tsx
 * <label>
 *   <Checkbox /> Accept terms and conditions
 * </label>
 * ```
 *
 * @example
 * Indeterminate state
 * ```tsx
 * <Checkbox checked="indeterminate" />
 * ```
 *
 * @param props - All props from Radix UI Checkbox.Root component
 * @param props.className - Additional CSS classes to apply to the checkbox
 * @param props.checked - Controlled checked state (boolean or "indeterminate")
 * @param props.defaultChecked - Default checked state for uncontrolled usage
 * @param props.disabled - Whether the checkbox is disabled
 * @param props.required - Whether the checkbox is required in a form
 * @param props.name - Form field name
 * @param props.value - Form field value
 * @param props.onCheckedChange - Callback fired when checked state changes
 *
 * @returns A styled checkbox component with indicator icons
 */
export function Checkbox({
  className,
  checked,
  onChange,
  onCheckedChange,
  value,
  size = 'sm',
  invert = false,
  ...props
}: Omit<ComponentProps<typeof CheckboxPrimitive.Root>, 'onChange' | 'value'> & {
  onChange?: (checked: boolean | 'indeterminate') => void
  value?: boolean | 'indeterminate'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  invert?: boolean
}) {
  const checkedValue = checked ?? value
  const invertedValue = invert ? !checkedValue : checkedValue
  const IconComponent = invert ? XIcon : CheckIcon
  return (
    <CheckboxPrimitive.Root
      className={cx(styles({ size }), className)}
      data-slot="checkbox"
      {...props}
      checked={invertedValue}
      onCheckedChange={(value) => {
        onCheckedChange?.(invert ? !value : value)
        onChange?.(invert ? !value : value)
      }}
      type="button"
    >
      <CheckboxPrimitive.Indicator
        className={css({
          display: 'grid',
          color: 'current',
          placeContent: 'center',
          transitionProperty: 'none',
        })}
        data-slot="checkbox-indicator"
      >
        <MinusIcon
          className={iconStyle({ size })}
          data-slot="checkbox-indicator-icon-indeterminate"
        />
        <IconComponent
          className={iconStyle({ size })}
          data-slot="checkbox-indicator-icon-check"
        />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

const styles = cva({
  base: {
    display: 'block',
    width: 4,
    minWidth: 4,
    height: 4,
    flexShrink: 0,
    borderWidth: '1px',
    borderColor: 'ring',
    borderRadius: 'sm',
    boxShadow: 'xs',
    cursor: 'pointer',
    outline: 'none',

    transitionProperty: 'box-shadow',
    _checked: {
      borderColor: 'primary',
      backgroundColor: 'primary',
      '& [data-slot=checkbox-indicator-icon-check]': { display: 'block' },
    },
    _dark: {
      backgroundColor: 'input/30',
      '&[aria-invalid=true]': { ringColor: 'destructive/40' },
      '&[data-state=checked]': { backgroundColor: 'primary' },
    },

    _disabled: { cursor: 'not-allowed', opacity: 0.5 },
    _focusVisible: {
      borderColor: 'ring',
      outlineStyle: 'solid',
      ringColor: 'ring/50',
      ringWidth: '3px',
    },
    _indeterminate: {
      borderColor: 'primary',
      backgroundColor: 'primary',
      '& [data-slot=checkbox-indicator-icon-indeterminate]': {
        display: 'block',
      },
    },
    _invalid: {
      borderColor: 'destructive',
      ringColor: 'destructive/20',
      ringWidth: '3px',
    },
    '& [data-slot=checkbox-indicator-icon-check]': { display: 'none' },
    '& [data-slot=checkbox-indicator-icon-indeterminate]': { display: 'none' },
  },
  variants: {
    size: {
      xs: { width: 3, minWidth: 3, height: 3 },
      sm: { width: 4, minWidth: 4, height: 4 },
      md: { width: 5, minWidth: 5, height: 5 },
      lg: { width: 6, minWidth: 6, height: 6 },
    },
  },
})

const iconStyle = cva({
  base: { stroke: 'white' },
  variants: {
    size: {
      xs: { width: 2.5, height: 2.5 },
      sm: { width: 3.5, height: 3.5 },
      md: { width: 4, height: 4 },
      lg: { width: 5, height: 5 },
    },
  },
})

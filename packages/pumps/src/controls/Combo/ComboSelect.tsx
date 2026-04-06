import { css, cva, cx } from '@msaspence/styled-system/css'

import { ClearButton } from '../Select/ClearButton.tsx'
import type { ComboProps } from './Combo.tsx'
import { Combo } from './Combo.tsx'

const triggerStyles = cva({
  base: {
    position: 'relative',
    display: 'inline-flex',
    width: 'full',
    minWidth: '0',
    height: '9',
    flexShrink: '0',
    alignItems: 'center',
    justifyContent: 'space-between',
    border: '1px solid',
    borderColor: 'border',
    borderRadius: 'md',
    backgroundColor: 'background',
    boxShadow: 'xs',
    cursor: 'pointer',
    fontSize: 'sm',
    outline: 'none',
    paddingX: 2,
    paddingY: 1,
    textStyle: 'button',
    transition: 'border-color 0.3s ease-out',
    _focus: { borderColor: 'ring' },
    _focusVisible: {
      borderColor: 'ring',
      ring: '3px solid',
      ringColor: 'ring/50',
    },
    _open: { borderColor: 'ring', ring: '3px solid', ringColor: 'ring/50' },
  },
  variants: {
    focused: { true: { borderColor: 'ring' }, false: {} },
    size: {
      xs: {
        height: 6,
        borderRadius: 'sm',
        fontSize: 'xs',
        paddingX: 2,
        paddingY: 1,
      },
      sm: { height: 8, fontSize: 'sm', paddingX: 2, paddingY: 2 },
      md: { height: '38px', fontSize: 'md', paddingX: 3, paddingY: 3 },
      lg: { height: '46px', fontSize: 'lg', paddingX: 3, paddingY: 3 },
    },
  },
  defaultVariants: { focused: false },
})

export function ComboSelect({
  className,
  clearable,
  defaultValue,
  placeholder = 'Select an option',
  value,
  options,
  size = 'sm',
  ...props
}: Omit<ComboProps, 'renderTrigger'> & {
  value?: string
  defaultValue?: string
  placeholder?: string
  clearable?: boolean
  className?: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
}) {
  return (
    <Combo
      clearable={clearable}
      defaultValue={defaultValue}
      options={options}
      renderTrigger={({ visiblyFocused, onClear, value, label }) => (
        <button
          className={cx(
            triggerStyles({ focused: visiblyFocused, size }),
            className,
          )}
          type="button"
        >
          <span
            className={css({
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            })}
          >
            {value ? (
              label
            ) : (
              <span className={css({ color: 'muted-foreground' })}>
                {placeholder}
              </span>
            )}
          </span>

          <ClearButton
            clearable={!!(clearable && value)}
            onClear={onClear}
            size={size}
          />
        </button>
      )}
      value={value}
      {...props}
    />
  )
}

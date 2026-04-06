import { CircleXIcon } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { forwardRef, useRef, useState } from 'react'
import { mergeRefs } from 'react-merge-refs'

import { css, cva, cx } from '@msaspence/styled-system/css'

import { PrefixSuffix } from './PrefixSuffix.tsx'

export type InputProps = Omit<
  ComponentProps<'input'>,
  'onChange' | 'prefix' | 'suffix' | 'size'
> & {
  className?: string
  clearable?: boolean
  defaultValue?: string
  icon?: ReactNode
  onChange?: (value: string) => void
  prefix?: ReactNode | { content: ReactNode; tooltip?: string }
  size?: 'xs' | 'sm' | 'md' | 'lg'
  suffix?: ReactNode | { content: ReactNode; tooltip?: string }
}

/**
 * Renders a styled text input with optional prefix, suffix, icon, and clear action.
 *
 * @param className additional class names appended to the styled input
 * @param clearable displays a trailing clear button when true and a value is present
 * @param icon leading icon rendered inside the input field
 * @param onChange callback notified with the next string value whenever the input updates
 * @param prefix content rendered to the left of the input, with optional tooltip support
 * @param suffix content rendered to the right of the input, with optional tooltip support
 * @param ref forwarded reference to the underlying input element
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    autoComplete,
    clearable,
    className,
    defaultValue,
    icon,
    onChange,
    prefix,
    size = 'sm',
    suffix,
    ...props
  }: InputProps,
  ref,
) {
  const localRef = useRef<HTMLInputElement>(null)
  const [stateValue, setStateValue] = useState(defaultValue ?? '')
  const value = props.value ?? stateValue
  const handleChange = (value: string) => {
    setStateValue(value)
    onChange?.(value)
  }
  return (
    <div
      className={css({
        position: 'relative',
        display: 'flex',
        borderRadius: 'md',
      })}
    >
      <PrefixSuffix prefix={prefix} size={size} />
      <input
        autoComplete={autoComplete}
        className={cx(
          !!prefix && 'with-prefix',
          !!suffix && 'with-suffix',
          inputStyles({ size }),
          className,
          clearable && value ? 'clearable' : undefined,
          !!icon && 'with-icon',
        )}
        data-slot="input"
        id={props.id ?? props.name}
        ref={mergeRefs([ref, localRef])}
        {...props}
        onChange={(event) => {
          handleChange(event.target.value)
        }}
        value={value}
      />
      {icon && (
        <div
          className={css({
            position: 'absolute',
            top: 2.5,
            left: 2.5,
            width: 4,
            height: 4,
            pointerEvents: 'none',
            '& svg': { width: 4, height: 4 },
          })}
        >
          {icon}
        </div>
      )}
      {clearable && value && (
        <CircleXIcon
          className={clearButtonStyles({ size })}
          onClick={() => {
            handleChange('')
            localRef.current?.focus()
          }}
        />
      )}
      <PrefixSuffix size={size} suffix={suffix} />
    </div>
  )
})
Input.displayName = 'Input'

const inputStyles = cva({
  base: {
    display: 'flex',
    width: 'full',
    minWidth: '0',
    height: 9,
    border: '1px solid',
    borderColor: 'border',
    borderRadius: 'md',
    backgroundColor: 'background',
    fontSize: 'sm',
    outline: 'none',
    transition: 'color, box-shadow, border-color 0.3s ease-out',
    _dark: { backgroundColor: 'input/30' },
    _disabled: { cursor: 'not-allowed', opacity: '0.5', pointerEvents: 'none' },
    _file: {
      display: 'inline-flex',
      height: '7',
      border: '0',
      backgroundColor: 'transparent',
      color: 'foreground',
      fontSize: 'sm',
      fontWeight: 'medium',
    },
    _focusVisible: { borderColor: 'ring', ring: '3px', ringColor: 'ring/50' },
    _invalid: {
      borderColor: 'destructive',
      ringColor: 'destructive/20',
      _dark: { ringColor: 'destructive/40' },
    },
    _placeholder: { color: 'muted-foreground' },
    _selection: { backgroundColor: 'primary', color: 'primary-foreground' },
    '&.clearable': { paddingRight: 8 },
    '&.with-icon': { paddingLeft: 8 },
    '&.with-prefix': { borderLeftRadius: 0 },
    '&.with-suffix': { borderRightRadius: 0 },
  },

  variants: {
    size: {
      xs: {
        height: 6,
        borderRadius: 'sm',
        fontSize: 'xs',
        paddingX: 2,
        paddingY: 1,
      },
      sm: { height: 8, fontSize: 'sm', paddingX: 2, paddingY: 2 },
      md: { height: '38px', fontSize: 'md', paddingX: 2.5, paddingY: 3 },
      lg: { height: '46px', fontSize: 'lg', paddingX: 2.5, paddingY: 3 },
    },
  },
})

const clearButtonStyles = cva({
  base: { position: 'absolute', cursor: 'pointer' },
  variants: {
    size: {
      lg: { top: '13px', right: 3, width: 5, height: 5, marginLeft: 3 },
      md: {
        top: 2.5,
        right: 3,
        width: '18px',
        height: '18px',
        marginLeft: 2.5,
      },
      sm: { top: 2, right: 2, width: 4, height: 4, marginLeft: 2 },
      xs: { top: 1.5, right: 2, width: 3, height: 3, marginLeft: 1.5 },
    },
  },
})

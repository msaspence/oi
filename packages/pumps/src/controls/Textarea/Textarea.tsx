import type { ComponentProps } from 'react'
import { forwardRef, useState } from 'react'

import { cva, cx } from '@msaspence/styled-system/css'

export type TextareaProps = Omit<
  ComponentProps<'textarea'>,
  'defaultValue' | 'onChange'
> & {
  className?: string
  defaultValue?: string
  onChange?: (value: string) => void
  size?: 'xs' | 'sm' | 'md' | 'lg'
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    { className, defaultValue, onChange, size = 'sm', ...props }: TextareaProps,
    ref,
  ) {
    const [stateValue, setStateValue] = useState(defaultValue ?? '')
    const value = props.value ?? stateValue
    return (
      <textarea
        className={cx(textareaStyles({ size }), className)}
        data-slot="textarea"
        id={props.id ?? props.name}
        ref={ref}
        {...props}
        onChange={(event) => {
          setStateValue(event.target.value)
          onChange?.(event.target.value)
        }}
        value={value}
      />
    )
  },
)
Textarea.displayName = 'Textarea'

const textareaStyles = cva({
  base: {
    display: 'flex',
    width: 'full',
    minWidth: '0',
    minHeight: '150px',
    border: '1px solid',
    borderColor: 'border',
    borderRadius: 'md',
    backgroundColor: 'background',
    fontSize: 'sm',
    lineHeight: 'normal',
    outline: 'none',
    resize: 'vertical',
    transition: 'color, box-shadow, border-color 0.3s ease-out',
    _dark: { backgroundColor: 'input/30' },
    _disabled: { cursor: 'not-allowed', opacity: '0.5', pointerEvents: 'none' },
    _focusVisible: { borderColor: 'ring', ring: '3px', ringColor: 'ring/50' },
    _invalid: {
      borderColor: 'destructive',
      ringColor: 'destructive/20',
      _dark: { ringColor: 'destructive/40' },
    },
    _placeholder: { color: 'muted-foreground' },
    _selection: { backgroundColor: 'primary', color: 'primary-foreground' },
  },
  variants: {
    size: {
      xs: { borderRadius: 'sm', fontSize: 'xs', paddingX: 2, paddingY: 1 },
      sm: { fontSize: 'sm', paddingX: 2, paddingY: 2 },
      md: { fontSize: 'md', paddingX: 2.5, paddingY: 3 },
      lg: { fontSize: 'lg', paddingX: 2.5, paddingY: 3 },
    },
  },
})

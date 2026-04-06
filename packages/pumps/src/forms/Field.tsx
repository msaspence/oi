import type { ElementType, ReactNode } from 'react'
import { forwardRef, useId } from 'react'
import type { FieldErrors } from 'react-hook-form'

import { css, cva } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

import { Checkbox } from '../controls/Checkbox/index.ts'
import { ComboSelect } from '../controls/Combo/ComboSelect.tsx'
import { ComboTags } from '../controls/Combo/ComboTags.tsx'
import { Input } from '../controls/Input/index.ts'
import { Passcode } from '../controls/Passcode/Passcode.tsx'
import { RadioGroup } from '../controls/Radio/index.tsx'
import { Select } from '../controls/Select/index.ts'
import { Slider } from '../controls/Slider/index.ts'
import { Textarea } from '../controls/Textarea/index.ts'
import { FieldHintAndError } from './FieldHintAndError.tsx'
import { FieldLabel } from './FieldLabel.tsx'
import { SubFields } from './SubFields.tsx'

const INPUT_TYPES = {
  checkbox: { Component: Checkbox, type: 'checkbox' },
  combo: { Component: ComboSelect, type: 'combo' },
  combotags: { Component: ComboTags, type: 'combotags' },
  text: { Component: Input, type: 'text' },
  textarea: { Component: Textarea, type: 'textarea' },
  password: { Component: Input, type: 'password' },
  passcode: { Component: Passcode, type: 'text' },
  radio: { Component: RadioGroup, type: 'radio' },
  select: { Component: Select, type: 'select' },
  slider: { Component: Slider, type: 'slider' },
}

type InputType = keyof typeof INPUT_TYPES

export type FieldProps = {
  as?: ElementType
  autoComplete?: string
  autoFocus?: boolean
  children?: ReactNode
  className?: SystemStyleObject
  clearable?: boolean
  error?: FieldErrors<any>[string] | null // eslint-disable-line @typescript-eslint/no-explicit-any
  helpPopover?: ReactNode
  hint?: string
  id?: string
  name: string
  label?: string
  length?: number
  optionsLoading?: boolean
  prefix?: { content: ReactNode; tooltip?: string }
  placeholder?: string
  searchEmpty?: string
  searchPlaceholder?: string
  searchable?: boolean
  subFields?: ReactNode
  size?: 'xs' | 'sm' | 'md' | 'lg'
  suffix?: ReactNode | { content: ReactNode; tooltip?: string }
  options?: { value: string; label: string }[]
  type?: InputType
  variant?: 'default' | 'inline' | 'inverse-inline'
} & (
  | {
      defaultValue?: string
      empty?: string
      options: { value: string; label: string }[]
      type: 'select' | 'combo' | 'radio'
      value?: string
      onChange?: (value: string) => void
    }
  | {
      defaultValue?: string
      type?: 'text' | 'textarea' | 'password' | 'passcode'
      value?: string
      onChange?: (value: string) => void
    }
  | {
      defaultValue?: boolean | 'indeterminate'
      type: 'checkbox'
      value?: boolean | 'indeterminate'
      onChange?: (value: boolean | 'indeterminate') => void
    }
  | {
      defaultValue?: string[]
      type: 'combotags'
      empty?: string
      options: { value: string; label: string }[]
      addLabel?: string
      value?: string[]
      onChange?: (value: string[]) => void
    }
  | {
      defaultValue?: number[]
      type: 'slider'
      value?: number[]
      onChange?: (value: number | number[]) => void
      max?: number
      min?: number
      step?: number
      marks?: ({ value: number; label?: ReactNode } | number)[]
      percentage?: boolean
      values?: 'tooltip' | 'none' | 'marks'
    }
)

const fieldStyles = cva({
  base: {
    '&:first-child': { marginTop: 0 },
    '&:first-child [data-component=FieldLabel]': { marginTop: '0' },
    '&:last-child': { marginBottom: '0' },
  },
  variants: {
    variant: {
      default: {},
      inline: {
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        '& [data-component=FieldLabel]': { marginTop: 0, marginBottom: 0 },
      },
      'inverse-inline': {
        display: 'flex',
        flexDirection: 'row-reverse',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: 2,
        '& [data-component=FieldLabel]': { marginTop: 0, marginBottom: 0 },
      },
    },
  },
})

const componentStyles = cva({
  base: { textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  variants: {
    variant: { default: { width: 'full' }, inline: { width: 'auto' } },
    multiline: {
      false: {},
      true: {
        overflowWrap: 'anywhere',
        textOverflow: 'clip',
        whiteSpace: 'pre-wrap',
      },
    },
  },
})

export const Field = forwardRef<
  HTMLInputElement | HTMLTextAreaElement,
  FieldProps
>(function Field(props: FieldProps, ref) {
  const {
    as,
    children,
    error,
    helpPopover,
    hint,
    id: idProp,
    label,
    onChange,
    size,
    subFields,
    type,
    value,
    variant = type === 'checkbox' ? 'inverse-inline' : 'default',
    ...inputProps
  } = props
  const { Component: typeAs, ...propsRest } = INPUT_TYPES[type || 'text']
  const Component = as || typeAs

  const id = useId()
  return (
    <div data-component="Field" data-slot="field">
      <div className={css(fieldStyles.raw({ variant }), props.className)}>
        {label && (
          <FieldLabel
            helpPopover={helpPopover}
            htmlFor={idProp ?? id}
            size={size}
            type={type}
            variant={variant}
          >
            {label}
            {variant === 'inline' ? ':' : ''}
          </FieldLabel>
        )}
        <div data-slot="field-component">
          {children ?? (
            <Component
              {...propsRest}
              {...inputProps}
              className={componentStyles({
                variant: variant === 'inverse-inline' ? 'inline' : variant,
                multiline: type === 'textarea',
              })}
              id={idProp ?? id}
              onChange={onChange}
              ref={ref}
              size={size}
              value={value}
            />
          )}
        </div>
      </div>
      <FieldHintAndError error={error} hint={hint} type={type} />
      <SubFields>{subFields}</SubFields>
    </div>
  )
})
Field.displayName = 'Field'

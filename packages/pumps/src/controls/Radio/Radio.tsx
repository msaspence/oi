'use client'

import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'
import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

import { RadioGroupItem } from './RadioGroupItem.tsx'

export type RadioGroupProps = Omit<
  ComponentProps<typeof RadioGroupPrimitive.Root>,
  'onChange'
> & {
  options: Array<{ value: string; label: string; hint?: string }>
  onChange?: (value: string) => void
  autoFocus?: boolean
  size?: 'xs' | 'sm' | 'md' | 'lg'
}

export function RadioGroup({
  options,
  onChange,
  className,
  autoFocus,
  size = 'sm',
  ...props
}: RadioGroupProps) {
  return (
    <RadioGroupRoot
      className={className}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          // Find the enclosing form and submit it
          const form = e.currentTarget.closest('form')
          if (form) form.requestSubmit()
        }
      }}
      onValueChange={onChange}
      {...props}
    >
      {options.map((option, index) => {
        return (
          <RadioGroupItem
            autoFocus={
              autoFocus &&
              (props.value ? option.value === props.value : index === 0)
            }
            hint={option.hint}
            key={option.value}
            label={option.label}
            size={size}
            value={option.value}
          />
        )
      })}
    </RadioGroupRoot>
  )
}

export function RadioGroupRoot({
  className,
  ...props
}: ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      className={cx(css({ display: 'grid', gap: 2 }), className)}
      data-slot="radio-group"
      {...props}
    />
  )
}

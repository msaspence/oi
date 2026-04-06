'use client'

import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'
import { CircleIcon } from 'lucide-react'
import type { ComponentProps } from 'react'

import { css, cva, cx } from '@msaspence/styled-system/css'

export function RadioGroupToggle({
  className,
  size = 'sm',
  ...props
}: ComponentProps<typeof RadioGroupPrimitive.Item> & {
  size?: 'xs' | 'sm' | 'md' | 'lg'
}) {
  return (
    <RadioGroupPrimitive.Item
      className={cx(styles({ size }), className)}
      data-slot="radio-group-item"
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        className={css({
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        })}
      >
        <CircleIcon className={iconStyles({ size })} />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
}

const styles = cva({
  base: {
    width: 4,
    height: 4,
    borderColor: 'primary',
    borderRadius: 'full',
    aspectRatio: '1',
    boxShadow: 'xs',
    color: 'primary',
    cursor: 'pointer',
    outline: 'none',
    transition: 'all',
    _disabled: { cursor: 'not-allowed', opacity: 0.5 },
    _focusVisible: { borderColor: 'ring', ring: '3px', ringColor: 'ring/50' },
  },
  variants: {
    size: {
      xs: { width: 3, height: 3, border: '1px solid' },
      sm: { width: 4, height: 4, border: '1.5px solid' },
      md: { width: 5, height: 5, border: '2px solid' },
      lg: { width: 6, height: 6, border: '2.5px solid' },
    },
  },
})

const iconStyles = cva({
  base: { fill: 'currentColor' },
  variants: {
    size: {
      xs: { width: 2, height: 2 },
      sm: { width: 2.5, height: 2.5 },
      md: { width: 3, height: 3 },
      lg: { width: 3.5, height: 3.5 },
    },
  },
})

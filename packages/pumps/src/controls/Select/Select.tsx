'use client'

import * as SelectPrimitive from '@radix-ui/react-select'
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from 'lucide-react'
import { type ComponentProps, useState } from 'react'

import { usePortalContainer } from '@msaspence/client-context'
import { css, cva, cx } from '@msaspence/styled-system/css'

import { ClearButton } from './ClearButton.tsx'

export function Select({
  clearable,
  defaultValue,
  id,
  options,
  onChange,
  placeholder,
  value: valueProp,
  size = 'md',
  ...props
}: ComponentProps<typeof SelectPrimitive.Root> & {
  clearable?: boolean
  id?: string
  placeholder?: string
  onChange?: (value: string | undefined) => void
  options: Array<{ value: string; label: string }>
  size?: 'sm' | 'md'
}) {
  const [valueState, setValueState] = useState<string | undefined>(defaultValue)
  const value = valueProp !== undefined ? valueProp : valueState
  const handleChange = (val: string | undefined) => {
    setValueState(val)
    onChange?.(val)
  }
  return (
    <SelectRoot {...props} onValueChange={handleChange} value={value}>
      <SelectTrigger
        clearable={clearable}
        id={id}
        onClear={() => handleChange(undefined)}
        size={size}
        value={value}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </SelectRoot>
  )
}

export function SelectRoot({
  ...props
}: ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />
}

export function SelectGroup({
  ...props
}: ComponentProps<typeof SelectPrimitive.Group>) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />
}

function SelectValue({
  ...props
}: ComponentProps<typeof SelectPrimitive.Value>) {
  return (
    <SelectPrimitive.Value
      className={css({
        display: 'block',
        overflow: 'hidden',
        pointerEvents: 'all !important',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      })}
      data-slot="select-value"
      {...props}
    />
  )
}

const triggerStyles = cva({
  base: {
    display: 'flex',
    width: 'full',
    height: 9,
    alignItems: 'center',
    justifyContent: 'space-between',
    border: '1px solid',
    borderColor: 'input',
    borderRadius: 'md',
    background: 'background',
    cursor: 'pointer',
    fontSize: 'sm',
    gap: 2,
    outline: 'none',
    shadow: 'xs',
    transition: 'all',
    whiteSpace: 'nowrap',
    _dark: { background: 'bg.muted/30', _hover: { background: 'bg.muted/50' } },
    _disabled: { cursor: 'not-allowed', opacity: 0.5 },
    _focusVisible: {
      borderColor: 'ring',
      ring: '3px solid',
      ringColor: 'ring/50',
    },
    _invalid: { borderColor: 'destructive', ringColor: 'destructive/20' },
    _placeholder: { color: 'muted-foreground' },
    '& [data-slot=select-value]': {
      overflow: 'hidden',
      alignItems: 'center',
      gap: 2,
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
    },
    '& svg:not([class*="text-"])': { color: 'fg.muted' },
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

function SelectTrigger({
  className,
  clearable,
  size = 'md',
  children,
  onClear,
  ...props
}: ComponentProps<typeof SelectPrimitive.Trigger> & {
  clearable?: boolean
  onClear?: () => void
  size?: 'sm' | 'md'
}) {
  return (
    <SelectPrimitive.Trigger
      className={cx(triggerStyles({ size }), className)}
      data-size={size}
      data-slot="select-trigger"
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ClearButton
          clearable={!!(clearable && props.value)}
          onClear={onClear}
          size={size}
        />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

export function SelectContent({
  className,
  children,
  position = 'popper',
  ...props
}: ComponentProps<typeof SelectPrimitive.Content>) {
  const portalContainer = usePortalContainer()
  return (
    <SelectPrimitive.Portal container={portalContainer}>
      <SelectPrimitive.Content
        className={cx(
          css({
            position: 'relative',
            zIndex: 100,
            width: 'var(--radix-select-trigger-width)',
            minWidth: '8rem',
            maxHeight:
              'calc(var(--radix-select-content-available-height) - var(--spacing-4))',
            border: '1px solid',
            borderColor: 'input',
            borderRadius: 'md',
            marginTop: 2,
            background: 'bg.default',
            backgroundColor: 'background',
            color: 'fg.default',
            overflowX: 'hidden',
            overflowY: 'auto',
            shadow: 'md',
            textStyle: 'body',
            transformOrigin: 'var(--radix-select-content-transform-origin)',
            '&[data-side=bottom]': { '--slide-in-from-top': '2px' },
            '&[data-side=left]': { '--slide-in-from-right': '2px' },
            '&[data-side=right]': { '--slide-in-from-left': '2px' },
            '&[data-side=top]': { '--slide-in-from-bottom': '2px' },
            '&[data-state=closed]': {
              animationDuration: '0.15s',
              animationName: 'fadeOut, zoomOut',
            },
            '&[data-state=open]': {
              animationDuration: '0.2s',
              animationName: 'fadeIn, zoomIn',
            },
          }),
          position === 'popper' &&
            css({
              '&[data-side=bottom]': { transform: 'translateY(1px)' },
              '&[data-side=left]': { transform: 'translateX(-1px)' },
              '&[data-side=right]': { transform: 'translateX(1px)' },
              '&[data-side=top]': { transform: 'translateY(-1px)' },
            }),
          className,
        )}
        data-slot="select-content"
        position={position}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          className={cx(
            css({ padding: 1 }),
            position === 'popper' &&
              css({
                width: 'full',
                minWidth: 'var(--radix-select-trigger-width)',
                height: 'var(--radix-select-trigger-height)',
                scrollMarginY: 1,
              }),
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

export function SelectLabel({
  className,
  ...props
}: ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      className={cx(
        css({ color: 'fg.muted', fontSize: 'xs', paddingX: 2, paddingY: 1.5 }),
        className,
      )}
      data-slot="select-label"
      {...props}
    />
  )
}

function SelectItem({
  className,
  children,
  ...props
}: ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      className={cx(
        css({
          position: 'relative',
          display: 'flex',
          width: 'full',
          alignItems: 'center',
          paddingRight: 8,
          paddingLeft: 2,
          borderRadius: 'sm',
          cursor: 'pointer',
          fontSize: 'sm',
          gap: 2,
          outline: 'none',
          paddingY: 1.5,
          userSelect: 'none',
          _disabled: { opacity: 0.5, pointerEvents: 'none' },
          _focus: { background: 'muted', color: 'foreground' },
          _hover: { background: 'muted' },
          '& span:last-child': {
            display: 'flex',
            alignItems: 'center',
            gap: 2,
          },
          '& svg': {
            width: 4,
            height: 4,
            flexShrink: 0,
            pointerEvents: 'none',
          },
          '& svg:not([class*="text-"])': { color: 'fg.muted' },
        }),
        className,
      )}
      data-slot="select-item"
      {...props}
    >
      <span
        className={css({
          position: 'absolute',
          right: 2,
          display: 'flex',
          width: 3.5,
          height: 3.5,
          alignItems: 'center',
          justifyContent: 'center',
        })}
      >
        <SelectPrimitive.ItemIndicator>
          <CheckIcon className={css({ width: 4, height: 4 })} />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}

export function SelectSeparator({
  className,
  ...props
}: ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      className={cx(
        css({
          height: '1px',
          background: 'border',
          marginX: '-1',
          marginY: 1,
          pointerEvents: 'none',
        }),
        className,
      )}
      data-slot="select-separator"
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      className={cx(
        css({ zIndex: 1, height: 0, padding: 0, cursor: 'default' }),
        className,
      )}
      data-slot="select-scroll-up-button"
      {...props}
    >
      <div
        className={css({
          display: 'flex',
          width: '100%',
          height: 4,
          justifyContent: 'center',
          padding: 2,
        })}
      >
        <ChevronUpIcon className={css({ width: 4, height: 4 })} />
      </div>
    </SelectPrimitive.ScrollUpButton>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      className={cx(
        css({ zIndex: 1, height: 0, padding: 0, cursor: 'default' }),
        className,
      )}
      data-slot="select-scroll-down-button"
      {...props}
    >
      <div
        className={css({
          display: 'flex',
          height: 4,
          justifyContent: 'center',
          padding: 2,
          marginTop: '-8',
        })}
      >
        <ChevronDownIcon className={css({ width: 4, height: 4 })} />
      </div>
    </SelectPrimitive.ScrollDownButton>
  )
}

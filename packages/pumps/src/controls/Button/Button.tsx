import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { forwardRef, useState } from 'react'
import { Link } from 'react-router'

import { css, cva, type RecipeVariantProps } from '@msaspence/styled-system/css'
import { cx } from '@msaspence/styled-system/css'
import type { ColorPalette } from '@msaspence/styled-system/tokens'

import { Tooltip } from '../../display/Tooltip/Tooltip.tsx'
import { LoadingSpinner } from '../../states/LoadingSpinner/LoadingSpinner.tsx'
import {
  type ConfirmationConfig,
  ConfirmationDialog,
} from './ConfirmationDialog.tsx'

export { ButtonGroup } from './ButtonGroup.tsx'

export const buttonStyles = cva({
  base: {
    position: 'relative',
    display: 'inline-block',
    overflow: 'hidden',
    boxSizing: 'border-box',
    flexShrink: '0',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid',
    borderWidth: 2,
    borderRadius: 'md',
    cursor: 'pointer',
    fontWeight: '600',
    lineHeight: '24px',
    outline: 'none',
    textStyle: 'button',
    transition: 'all',
    whiteSpace: 'nowrap',
    _disabled: {
      cursor: 'not-allowed',
      opacity: '0.5',
      textDecoration: 'none',
    },
    _focusVisible: {
      position: 'relative',
      zIndex: '10',
      outlineStyle: 'solid',
      ringColor: 'var(--button-background)/50',
      ringWidth: '3px',
    },
    _invalid: {
      borderColor: 'destructive',
      ringColor: 'destructive/20',
      _dark: { ringColor: 'destructive/40' },
    },
    _open: { ringColor: 'ring/50', ringWidth: '3px' },
    '& svg': {
      width: '4',
      height: '4',
      flexShrink: '0',
      pointerEvents: 'none',
    },
  },
  variants: {
    color: {
      primary: {
        '--button-background': 'var(--colors-primary)',
        '--button-foreground': 'var(--colors-primary-foreground)',
      },
      secondary: {
        '--button-background': '{colors.stone.300}',
        '--button-foreground': '{colors.grey.900}',
      },
      red: {
        '--button-background': '{colors.red.400}',
        '--button-foreground': '{colors.grey.900}',
      },
      orange: {
        '--button-background': '{colors.orange.400}',
        '--button-foreground': '{colors.grey.900}',
      },
      amber: {
        '--button-background': '{colors.amber.400}',
        '--button-foreground': '{colors.grey.900}',
      },
      yellow: {
        '--button-background': '{colors.yellow.400}',
        '--button-foreground': '{colors.grey.900}',
      },
      lime: {
        '--button-background': '{colors.lime.400}',
        '--button-foreground': '{colors.grey.900}',
      },
      green: {
        '--button-background': '{colors.green.400}',
        '--button-foreground': '{colors.grey.900}',
      },
      emerald: {
        '--button-background': '{colors.emerald.400}',
        '--button-foreground': '{colors.grey.900}',
      },
      teal: {
        '--button-background': '{colors.teal.400}',
        '--button-foreground': '{colors.grey.900}',
      },
      cyan: {
        '--button-background': '{colors.cyan.400}',
        '--button-foreground': '{colors.grey.900}',
      },
      sky: {
        '--button-background': '{colors.sky.400}',
        '--button-foreground': '{colors.grey.900}',
      },
      blue: {
        '--button-background': '{colors.blue.400}',
        '--button-foreground': '{colors.grey.900}',
      },
      indigo: {
        '--button-background': '{colors.indigo.400}',
        '--button-foreground': '{colors.grey.900}',
      },
      violet: {
        '--button-background': '{colors.violet.400}',
        '--button-foreground': '{colors.grey.900}',
      },
      purple: {
        '--button-background': '{colors.purple.400}',
        '--button-foreground': '{colors.grey.900}',
      },
      fuchsia: {
        '--button-background': '{colors.fuchsia.400}',
        '--button-foreground': '{colors.grey.900}',
      },
      pink: {
        '--button-background': '{colors.pink.400}',
        '--button-foreground': '{colors.grey.900}',
      },
      gray: {
        '--button-background': '{colors.gray.400}',
        '--button-foreground': '{colors.grey.900}',
      },
      stone: {
        '--button-background': '{colors.stone.400}',
        '--button-foreground': '{colors.grey.900}',
      },
      slate: {
        '--button-background': '{colors.slate.400}',
        '--button-foreground': '{colors.grey.900}',
      },
      zinc: {
        '--button-background': '{colors.zinc.400}',
        '--button-foreground': '{colors.grey.900}',
      },
    },
    hero: {
      true: {
        display: 'flex',
        width: 36,
        height: 'auto',
        flexDirection: 'column',
        aspectRatio: '1/1',
        fontWeight: 'bold',
        gap: 2,
        paddingX: 8,
      },
    },
    variant: {
      solid: {
        borderColor: 'var(--button-background)',
        backgroundColor: 'var(--button-background) !important',
        boxShadow: 'xs',
        color: 'var(--button-foreground) !important',
        _hover: { background: 'var(--button-background)/90' },
      },
      outline: {
        borderColor: 'var(--button-background)',
        background: 'background',
        boxShadow: 'xs',
        _hover: { background: 'var(--button-background)/10' },
      },
      ghost: {
        borderColor: 'transparent',
        _focus: {
          borderColor: 'transparent',
          backgroundColor: 'var(--button-background)/10',
        },
        _hover: {
          borderColor: 'var(--button-background)/10',
          backgroundColor: 'var(--button-background)/10',
          _dark: { background: 'accent/50' },
        },
        _open: { background: 'accent' },
      },
      link: {
        display: 'inline',
        height: 'auto',
        padding: '1',
        borderColor: 'transparent',
        // margin: '-1',
        color: 'inherit',
        fontSize: 'inherit',
        paddingInline: '1',
        textUnderlineOffset: '4px',
        _focusVisible: {
          color: 'color-mix(in srgb, var(--button-background) 70%, black)',
          ring: '2px solid color-mix(in srgb, var(--button-background) 70%, black)',
        },
        _hover: {
          color: 'color-mix(in srgb, var(--button-background) 70%, black)',
        },
        _open: { background: 'var(--button-background)/10' },
      },
      hint: {
        display: 'inline',
        // height: 'auto',
        padding: '1',
        borderColor: 'transparent',
        margin: '-1',
        color: 'muted-foreground/50',
        fontSize: 'inherit',
        paddingInline: '1',
        textUnderlineOffset: '4px',
        _focus: {
          color: 'color-mix(in srgb, var(--button-background) 70%, black)',
        },
        _hover: {
          color: 'color-mix(in srgb, var(--button-background) 70%, black)',
        },
      },
    },
    size: {
      xs: {
        borderRadius: 'sm',
        fontSize: 'xs',
        lineHeight: '14px',
        paddingX: 1.5,
        paddingY: 1,
        '& .ButtonContent': { gap: 1 },
        '& svg': { width: 3.5, height: 3.5 },
        '&.IconOnly': { paddingX: 1 },
      },
      sm: {
        borderRadius: 'md',
        fontSize: 'sm',
        lineHeight: '14px',
        paddingX: 2.5,
        paddingY: 2,
        '& .ButtonContent': { gap: 1 },
        '& svg': { width: 3.5, height: 3.5 },
        '&.IconOnly': { paddingX: 2 },
      },
      md: {
        fontSize: 'md',
        lineHeight: '20px',
        paddingX: 3,
        paddingY: 2,
        '& .ButtonContent': { gap: 1.5 },
        '& svg': { width: '18px', height: '18px' },
        '&.IconOnly': { paddingX: 2 },
      },
      lg: {
        borderRadius: 'md',
        fontSize: 'xl',
        paddingX: 4,
        paddingY: 2.5,
        '& svg': { width: 6, height: 6 },
        '&.IconOnly': { paddingX: 2.5, paddingY: 2.5 },
      },
    },
    rounded: { true: { borderRadius: 'full' } },
  },
  defaultVariants: { variant: 'solid', size: 'md', color: 'primary' },
  compoundVariants: [
    { variant: 'link', size: 'md', css: { paddingInline: '1' } },
    { variant: 'link', size: 'sm', css: { paddingInline: '1' } },
    { variant: 'link', size: 'lg', css: { paddingInline: '1' } },
    { variant: 'hint', size: 'md', css: { paddingInline: '1' } },
    { variant: 'hint', size: 'sm', css: { paddingInline: '1' } },
    { variant: 'hint', size: 'lg', css: { paddingInline: '1' } },
  ],
})

const spinnerStyles = cva({
  base: { position: 'absolute', top: '50%', left: '50%', transition: 'all' },
  variants: {
    isLoading: {
      true: { opacity: 1, transform: 'translate(-50%, -50%)' },
      false: { opacity: 0, transform: 'translate(-50%, 50%)' },
    },
  },
})

const contentStyles = cva({
  base: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textOverflow: 'ellipsis',
    transition: 'all',
    whiteSpace: 'nowrap',
  },
  variants: {
    hero: {
      true: {
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 'bold',
        gap: 1,
        '& svg': { width: 16, height: 16 },
      },
    },
    isLoading: {
      true: { top: '-0.5rem', opacity: 0 },
      false: { top: '0', opacity: 1 },
    },
    size: { xs: { gap: 1 }, sm: { gap: 1 }, md: { gap: 1.5 }, lg: { gap: 2 } },
  },
})
export type ButtonVariants = RecipeVariantProps<typeof buttonStyles> & {
  isLoading?: boolean
}
export type ButtonProps = Omit<ComponentProps<'button'>, 'onClick'> &
  ButtonVariants & {
    color?: ColorPalette
    confirmation?: ConfirmationConfig
    hero?: boolean
    icon?: ReactElement
    iconEnd?: ReactElement
    newTab?: boolean
    onClick?: (
      event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>,
    ) => void
    tooltip?: ReactNode
  } & Partial<ComponentProps<typeof Link>>
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const Button = forwardRef<any, ButtonProps>(function Button(
  {
    children,
    confirmation,
    className,
    color,
    disabled,
    hero,
    icon,
    iconEnd,
    isLoading = false,
    newTab = false,
    onClick,
    rounded,
    size = 'md',
    state,
    to,
    tooltip,
    variant,
    ...props
  }: ButtonProps,
  ref,
) {
  const [pendingEvent, setPendingEvent] = useState<React.MouseEvent<
    HTMLButtonElement | HTMLAnchorElement
  > | null>(null)

  function handleClick(
    event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>,
  ) {
    if (disabled) return
    if (confirmation) {
      event.preventDefault()
      setPendingEvent(event)
    } else {
      onClick?.(event)
    }
  }

  const commonComponentProps = {
    ...props,
    disabled: disabled,
    'data-slot': 'button',
    className: cx(
      buttonStyles({ color, hero, variant, size, rounded }),
      'Button',
      `Variant-${variant ?? 'default'} Size-${size}`,
      !icon !== !iconEnd && !children && 'IconOnly',
      className,
    ),
    onClick: handleClick,
    children: (
      <div>
        <LoadingSpinner className={spinnerStyles({ isLoading })} size={size} />
        <div
          className={contentStyles({ isLoading, size, hero })}
          data-slot="Button-content"
        >
          {icon}
          {children && (
            <div
              className={css({
                overflow: 'hidden',
                marginY: '-1',
                paddingY: '1',
                textOverflow: 'ellipsis',
              })}
            >
              {children}
            </div>
          )}
          {iconEnd}
        </div>
      </div>
    ),
    ref,
  }
  return (
    <>
      <Tooltip asChild tooltip={tooltip}>
        {to ? (
          <Link
            {...commonComponentProps}
            rel={newTab ? 'noopener noreferrer' : undefined}
            state={state}
            target={newTab ? '_blank' : '_self'}
            to={to}
          />
        ) : (
          <button {...commonComponentProps} />
        )}
      </Tooltip>
      {confirmation && (
        <ConfirmationDialog
          confirmation={confirmation}
          onConfirm={onClick}
          onPendingEventChange={setPendingEvent}
          pendingEvent={pendingEvent}
        />
      )}
    </>
  )
})

Button.displayName = 'Button'

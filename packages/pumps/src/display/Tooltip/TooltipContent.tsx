'use client'

import * as TooltipPrimitive from '@radix-ui/react-tooltip'
import type { ComponentProps, ReactNode } from 'react'

import { usePortalContainer } from '@msaspence/client-context'
import { css, cva, cx } from '@msaspence/styled-system/css'

const tooltipStyles = cva({
  base: {
    zIndex: 800,
    width: 'fit-content',
    borderRadius: 'md',
    '--animation-enter-opacity': 0,

    '--animation-enter-scale': 0.95,
    animationStyle: 'enter',

    backgroundColor: 'primary',
    color: 'primary-foreground',
    fontSize: 'xs',
    paddingX: '3',
    paddingY: '1.5',
    textStyle: 'body',
    textWrap: 'balance',
    transformOrigin: 'var(--radix-tooltip-content-transform-origin)',

    '&[data-side="bottom"]': {
      '--animation-enter-translate-y': 'calc(-1 * var(--spacing-2))',
    },
    '&[data-side="left"]': {
      '--animation-enter-translate-x': 'calc(-1 * var(--spacing-2))',
    },
    '&[data-side="right"]': {
      '--animation-enter-translate-x': 'calc(var(--spacing-2))',
    },
    '&[data-side="top"]': {
      '--animation-enter-translate-y': 'calc(var(--spacing-2))',
    },
    '&[data-state="closed"]': {
      '--animation-exit-opacity': 0,
      '--animation-exit-scale': 0.95,
      animationStyle: 'exit',
    },
  },
  variants: {
    variant: {
      default: {},
      toast: {
        border: '1px solid',
        borderColor: 'border',
        backgroundColor: 'background',
        color: 'foreground',
        '&[data-side="bottom"],&[data-side="top"],&[data-side="left"],&[data-side="right"]':
          {
            '--animation-enter-scale': '1',
            '--animation-enter-translate-x': '0',
            '--animation-enter-translate-y': 'calc(var(--spacing-3))',
            '--animation-exit-scale': '1',
            '--animation-exit-translate-x': '0',
            '--animation-exit-translate-y': 'calc(-1 * var(--spacing-3))',
          },
      },
    },
    color: { success: {} },
  },

  compoundVariants: [
    { color: 'success', variant: 'toast', css: { borderColor: 'success' } },
  ],
})

const tooltipInnerStyles = cva({
  base: { display: 'flex', alignItems: 'center', gap: 2 },
  variants: { variant: { default: { gap: 2 }, toast: { gap: 1 } } },
})

export function TooltipContent({
  variant,
  arrow = variant !== 'toast',
  className,
  color,
  icon,
  sideOffset = arrow === false || variant === 'toast' ? 8 : 0,
  side = variant === 'toast' ? 'right' : 'bottom',
  children,
  ...props
}: ComponentProps<typeof TooltipPrimitive.Content> & {
  arrow?: boolean
  icon?: ReactNode
  variant?: 'toast' | 'default'
  color?: 'success'
}) {
  const portalContainer = usePortalContainer()

  return (
    <TooltipPrimitive.Portal container={portalContainer}>
      <TooltipPrimitive.Content
        className={cx(tooltipStyles({ color, variant }), className)}
        data-slot="tooltip-content"
        role={variant === 'toast' ? 'alert' : 'tooltip'}
        side={side}
        sideOffset={sideOffset}
        {...props}
      >
        <div className={tooltipInnerStyles({ variant })}>
          {icon}
          {children}
        </div>
        {arrow && (
          <TooltipPrimitive.Arrow
            className={cx(
              'tooltip-arrow',
              css({
                zIndex: '50',
                width: '2.5',
                height: '2.5',
                borderRadius: '2px',
                backgroundColor: 'primary',
                fill: 'primary',
                transform: 'translateY(calc(-50% - 2px)) rotate(45deg)',
              }),
            )}
          />
        )}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

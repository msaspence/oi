'use client'

import * as PopoverPrimitive from '@radix-ui/react-popover'
import { XIcon } from 'lucide-react'
import type { ComponentProps } from 'react'

import { usePortalContainer } from '@msaspence/client-context'
import { css, cva, cx } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

export function Popover({
  ...props
}: ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />
}

export function PopoverTrigger({
  ...props
}: ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

export const popoverAnimation = css.raw({
  _closed: {
    '--animation-exit-opacity': 0,
    '--animation-exit-scale': 0.95,
    animationStyle: 'exit',
    '&[data-side="bottom"]': {
      '--animation-exit-translate-y': 'calc(-1 * var(--spacing-2))',
    },
    '&[data-side="left"]': {
      '--animation-exit-translate-x': 'calc(-1 * var(--spacing-2))',
    },
    '&[data-side="right"]': {
      '--animation-exit-translate-x': 'calc(var(--spacing-2))',
    },
    '&[data-side="top"]': {
      '--animation-exit-translate-y': 'calc(var(--spacing-2))',
    },
  },
  _open: {
    '--animation-enter-opacity': 0,
    '--animation-enter-scale': 0.95,
    animationStyle: 'enter',
  },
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
})

const styles = cva({
  base: {
    position: 'relative',
    zIndex: 602,
    width: 'var(--radix-popover-width, var(--radix-popover-trigger-width))',
    padding: 4,
    border: '1px solid',
    borderColor: 'border',
    borderRadius: 'md',
    backgroundColor: 'background',
    outline: 'none',
    shadow: 'md',
    textStyle: 'body',
    transformOrigin: '50%',
  },
  variants: { compact: { true: { padding: 2 } } },
})
const closeStyles = cva({
  base: {
    position: 'absolute',
    top: 4,
    right: 4,
    borderRadius: 'xs',
    color: 'muted-foreground',
    cursor: 'pointer',
    opacity: '0.7',
    transition: 'opacity',
    _focus: {
      outline: 'none',
      ring: '2px',
      ringColor: 'ring',
      ringOffset: '2px',
    },
    _hover: { opacity: '1' },
    '& svg': {
      width: '4',
      height: '4',
      flexShrink: '0',
      pointerEvents: 'none',
    },
  },
  variants: { compact: { true: { top: 2, right: 2 } } },
})
export function PopoverContent({
  dark,
  showArrow = true,
  showCloseIcon = true,
  children,
  className,
  compact,
  sideOffset = 4,
  ...props
}: Omit<ComponentProps<typeof PopoverPrimitive.Content>, 'className'> & {
  dark?: boolean
  showArrow?: boolean
  showCloseIcon?: boolean
  compact?: boolean
  className?: SystemStyleObject
}) {
  const portalContainer = usePortalContainer()
  return (
    <PopoverPrimitive.Portal container={portalContainer}>
      <PopoverPrimitive.Content
        className={cx(
          dark ? 'dark' : 'light',
          css(styles.raw({ compact }), popoverAnimation, className),
        )}
        collisionPadding={12}
        data-slot="popover-content"
        sideOffset={sideOffset}
        {...props}
      >
        {showArrow && (
          <PopoverPrimitive.Arrow
            className={css({
              zIndex: 61,
              fill: 'background',
              '& polygon': { stroke: 'background', strokeWidth: '1px' },
            })}
          />
        )}
        {showCloseIcon ? (
          <PopoverPrimitive.Close className={closeStyles({ compact })}>
            <XIcon />
            <span className={css({ srOnly: true })}>Close</span>
          </PopoverPrimitive.Close>
        ) : null}
        {children}
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  )
}

export function PopoverAnchor({
  ...props
}: ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />
}

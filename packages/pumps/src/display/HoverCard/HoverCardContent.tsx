import * as HoverCardPrimitive from '@radix-ui/react-hover-card'
import type { ComponentProps } from 'react'

import { usePortalContainer } from '@msaspence/client-context'
import { css } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

export function HoverCardContent({
  arrow = true,
  arrowStyles,
  children,
  className,
  align = 'center',
  sideOffset = 4,
  ...props
}: Omit<ComponentProps<typeof HoverCardPrimitive.Content>, 'className'> & {
  arrow?: boolean
  arrowStyles?: SystemStyleObject
  className?: SystemStyleObject
}) {
  const portalContainer = usePortalContainer()
  return (
    <HoverCardPrimitive.Portal
      container={portalContainer}
      data-slot="hover-card-portal"
    >
      <HoverCardPrimitive.Content
        align={align}
        avoidCollisions={true}
        className={css(
          {
            zIndex: 500,
            width: '64',
            padding: 3,
            border: '1px solid',
            borderColor: 'border',
            borderRadius: 'md',
            backgroundColor: 'card',
            boxShadow: 'md',
            color: 'foreground',
            outline: 'none',
            textStyle: 'body',
            transformOrigin: 'var(--radix-hover-card-content-transform-origin)',
            _closed: {
              '--animation-exit-opacity': 0,
              '--animation-exit-scale': 0.95,
              animationStyle: 'exit',
            },
            _open: {
              '--animation-enter-opacity': 0,
              '--animation-enter-scale': 0.95,
              animationStyle: 'enter',
            },
            '&[data-side="bottom"]': {
              '--animation-enter-translate-y': 'calc(-1 * var(--spacing-2))',
              '--animation-exit-translate-y': 'calc(-1 * var(--spacing-2))',
            },
            '&[data-side="left"]': {
              '--animation-enter-translate-x': 'calc(var(--spacing-2))',
              '--animation-exit-translate-x': 'calc(-1 * var(--spacing-2))',
            },
            '&[data-side="right"]': {
              '--animation-enter-translate-x': 'calc(-1 * var(--spacing-2))',
              '--animation-exit-translate-x': 'calc(var(--spacing-2))',
            },
            '&[data-side="top"]': {
              '--animation-enter-translate-y': 'calc(var(--spacing-2))',
              '--animation-exit-translate-y': 'calc(var(--spacing-2))',
            },
          },
          className,
        )}
        collisionPadding={12}
        data-slot="hover-card-content"
        sideOffset={sideOffset}
        {...props}
      >
        {children}
        {arrow && (
          <>
            <HoverCardPrimitive.Arrow
              className={css(
                { fill: 'border', transform: 'translateY(1.5px) scale(1.2)' },
                arrowStyles,
              )}
            />
            <HoverCardPrimitive.Arrow
              className={css({ fill: 'card' }, arrowStyles)}
            />
          </>
        )}
      </HoverCardPrimitive.Content>
    </HoverCardPrimitive.Portal>
  )
}

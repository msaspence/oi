import type * as SheetPrimitive from '@radix-ui/react-dialog'
import { animated } from '@react-spring/web'
import type { ComponentProps } from 'react'

import { cva, cx } from '@msaspence/styled-system/css'

import { useSheetContext } from './Sheet.tsx'
import { SheetOverlay } from './SheetOverlay.tsx'

const sheetContentVariants = cva({
  base: {
    position: 'fixed',
    zIndex: 51,
    display: 'flex',
    flexDirection: 'column',
    '--sheet-size':
      'min(95%, max(var(--sheet-size-min), min(var(--sheet-size-max), var(--sheet-size-ideal))))',
    '--sheet-size-ideal': 'var(--sheet-size-xs)',
    lg: {
      position: 'absolute',
      flexShrink: 0,
      '--sheet-size-ideal': 'var(--sheet-size-lg)',
      opacity: 1,
    },
    md: {
      '--sheet-size-ideal': 'var(--sheet-size-md)',
      opacity: 'var(--sheet-animation-opacity)',
    },
    sm: { '--sheet-size-ideal': 'var(--sheet-size-sm)' },
    touchAction: 'none',
    transform:
      'translateX(calc(var(--sheet-inversion) * var(--sheet-animation-offset)))',
  },
  variants: {
    side: {
      right: {
        right: 0,
        width: 'var(--sheet-size)',
        height: 'calc(100dvh - var(--spacing-4))',
        paddingRight: 2,
        marginTop: 2,
        '--sheet-inversion': 1,
        insetY: 0,
        smDown: {
          right: '-1px',
          height: '100dvh',
          paddingRight: 0,
          marginTop: 0,
        },
        transform: 'translateX(var(--sheet-animation-offset))',
      },
      left: {
        left: 0,
        width: 'var(--sheet-size)',
        height: 'calc(100dvh - var(--spacing-4))',
        paddingLeft: 2,
        marginTop: 2,
        insetY: 0,
        smDown: {
          left: '-1px',
          height: '100dvh',
          paddingLeft: 0,
          marginTop: 0,
        },
        transform: 'translateX(calc(-1 * var(--sheet-animation-offset)))',
      },
      top: {
        top: 0,
        width: 'calc(100vw - var(--spacing-4))',
        height: 'auto',
        maxHeight: 'calc(100vh - var(--spacing-4))',
        paddingTop: 2,
        marginLeft: 2,
        insetX: 0,
        smDown: { top: '-1px', width: '100vw', paddingTop: 0, marginLeft: 0 },
        transform: 'translateY(calc(-1 * var(--sheet-animation-offset)))',
      },
      bottom: {
        bottom: 0,
        width: 'var(--sheet-size)',
        height: 'auto',
        maxHeight: 'calc(100vh - var(--spacing-4))',
        paddingBottom: 2,
        marginLeft: 2,
        insetX: 0,
        smDown: {
          bottom: '-1px',
          width: '100vw',
          paddingBottom: 0,
          marginLeft: 0,
        },
        transform: 'translateY(var(--sheet-animation-offset))',
      },
    },
  },
  defaultVariants: { side: 'right' },
})

export function SheetDrawer({
  className,
  children,
  ...props
}: ComponentProps<typeof SheetPrimitive.Content>) {
  const {
    bindCloseGesture,
    drawerRef,
    side,
    isOpen,
    isClosing,
    styleSizeVariables,
    springs: { opacity, offset },
  } = useSheetContext()
  const bind = bindCloseGesture()
  const contentProps = {
    className: cx(sheetContentVariants({ side }), className),
    'data-slot': 'SheetDrawer-content',
    'data-state': isOpen && !isClosing ? 'open' : 'closed',
    ref: drawerRef,
    style: {
      ...styleSizeVariables,
      '--sheet-animation-offset': offset.to((x) => {
        return `calc(${x}%)`
      }),
      '--sheet-animation-opacity': opacity.to((x) => {
        return 1 - x
      }),
    },
    ...props,
    ...bind,
  }

  return (
    <>
      <SheetOverlay />
      <animated.div {...contentProps}>{children}</animated.div>
    </>
  )
}

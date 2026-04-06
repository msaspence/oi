import { animated } from '@react-spring/web'
import type { ComponentProps } from 'react'

import { css, cva } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

import { useSheetContext } from './Sheet.tsx'

const styles = cva({
  base: {
    height: '100%',
    flex: 1,
    '--sheet-size':
      'min(95%, max(var(--sheet-size-min), min(var(--sheet-size-max), var(--sheet-size-ideal))))',
    '--sheet-size-ideal': 'var(--sheet-size-xs)',
    lg: { '--sheet-size-ideal': 'var(--sheet-size-lg)' },
    md: { '--sheet-size-ideal': 'var(--sheet-size-md)' },
    sm: { '--sheet-size-ideal': 'var(--sheet-size-sm)' },
    smDown: {
      transform:
        'translateX(calc(-30% * calc(var(--sheet-inset-size-adjustment) / 100)))',
    },
  },
  variants: {
    side: {
      left: {
        lg: {
          width:
            'calc(100% - calc(var(--sheet-size) * calc(var(--sheet-inset-size-adjustment) / 100)))',
          marginLeft:
            'calc(var(--sheet-size) * calc(var(--sheet-inset-size-adjustment) / 100))',
        },
        touchAction: 'pan-y',
      },
      right: {
        lg: {
          width:
            'calc(100% - calc(var(--sheet-size) * calc(var(--sheet-inset-size-adjustment) / 100)))',
        },
        touchAction: 'pan-y',
      },
      top: { touchAction: 'pan-x' },
      bottom: { touchAction: 'pan-x' },
    },
  },
})
export function SheetInset({
  className,
  children,
  ...props
}: Omit<ComponentProps<'main'>, 'className'> & {
  className?: SystemStyleObject
}) {
  const {
    bindOpenGesture,
    springs,
    styleSizeVariables,
    side,
    isOpen,
    isSideBySide,
  } = useSheetContext()
  return (
    <animated.main
      className={css(styles.raw({ side }), className)}
      data-slot="SheetInset-root"
      {...props}
      {...bindOpenGesture()}
      inert={isOpen && !isSideBySide}
      style={{
        ...styleSizeVariables,
        '--sheet-inset-size-adjustment': springs.offset.to((x) => {
          return 100 - x
        }),
      }}
    >
      {children}
    </animated.main>
  )
}

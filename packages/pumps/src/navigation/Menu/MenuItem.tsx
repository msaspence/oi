import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

type MenuItemOwnProps = { children?: ReactNode }

// Polymorphic prop helpers
type PolymorphicProps<E extends ElementType> = MenuItemOwnProps & {
  as?: E
} & Omit<ComponentPropsWithoutRef<E>, keyof MenuItemOwnProps | 'as'>

export type MenuItemProps<E extends ElementType = 'div'> = PolymorphicProps<E>

export function MenuItem<E extends ElementType = 'div'>({
  className,
  children,
  as,
  ...props
}: MenuItemProps<E>) {
  const Comp = (as || 'div') as ElementType
  return (
    <Comp
      className={cx(
        css({
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          cursor: 'pointer',
          gap: '2',
          outline: 'none',
          paddingX: '4',
          paddingY: '1.5',
          textStyle: 'body',
          transition: 'all',
          userSelect: 'none',
          _disabled: { opacity: 0.5, pointerEvents: 'none' },
          _highlighted: { backgroundColor: 'accent' },
          _hover: { backgroundColor: 'accent/40' },
          '& .lucide': { width: '4', height: '4' },
        }),
        className,
      )}
      data-slot="menu-item"
      {...(props as unknown as ComponentPropsWithoutRef<E>)}
    >
      {children}
    </Comp>
  )
}

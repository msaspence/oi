import type { ReactNode } from 'react'
import { Link, useMatch } from 'react-router'

import { css, cx } from '@msaspence/styled-system/css'

export function SidebarSubMenuItem({
  className,
  children,
  isActive: isActiveProp,
  to,
  match,
}: {
  className?: string
  children: ReactNode
  isActive?: boolean
  to?: string
  match?: string
}) {
  const isMatch = useMatch(match ?? to ?? '__no_match__')
  const isActive = isActiveProp === undefined ? isMatch : isActiveProp
  const componentProps = {
    children,
    className: cx(
      css({
        position: 'relative',
        display: 'flex',
        width: 'full',
        alignItems: 'center',
        borderRadius: 'md',
        cursor: 'pointer',
        gap: 2,
        outline: 'none',
        paddingX: 2,
        paddingY: 0.5,
        textStyle: 'body',
        transition: 'all',
        userSelect: 'none',
        _active: { backgroundColor: 'primary', color: 'primary-foreground' },
        _disabled: { opacity: 0.5, pointerEvents: 'none' },
        _focus: { backgroundColor: 'accent' },
        _highlighted: { backgroundColor: 'accent' },
        _hover: { backgroundColor: 'accent' },
        '& .lucide': { width: '4', height: '4' },
      }),
      className,
    ),
    'data-slot': 'sidebar-menu-sub-button',
    'data-sidebar': 'menu-sub-button',
    'data-active': isActive ? true : undefined,
  }
  return (
    <li
      className={css({ position: 'relative' })}
      data-sidebar="menu-sub-item"
      data-slot="sidebar-menu-sub-item"
    >
      {to ? (
        <Link to={to} {...componentProps} />
      ) : (
        <button {...componentProps} type="button" />
      )}
    </li>
  )
}

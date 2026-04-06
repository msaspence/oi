import type { ReactNode } from 'react'
import { Link, useMatch } from 'react-router'

import { css, cx } from '@msaspence/styled-system/css'

export function SidebarMenuItem({
  children,
  className,
  isActive: isActiveProp,
  to,
  match,
}: {
  children: ReactNode
  isActive?: boolean
  className?: string
  to?: string
  match?: string
}) {
  const isMatch = useMatch(match ?? to ?? '')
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
        paddingX: 3,
        paddingY: 1.5,
        textStyle: 'body',
        transition: 'all',
        userSelect: 'none',
        _active: { backgroundColor: 'primary', color: 'primary-foreground' },
        _disabled: { opacity: 0.5, pointerEvents: 'none' },
        _focusVisible: { backgroundColor: 'accent' },
        _highlighted: { backgroundColor: 'accent' },
        _hover: { backgroundColor: 'accent' },
        '& .lucide': { width: 4, height: 4 },
      }),
      className,
    ),
    'data-slot': 'sidebar-menu-button',
    'data-sidebar': 'menu-button',
    'data-active': isActive ? true : undefined,
  }
  return (
    <li
      data-active={isActive ? true : undefined}
      data-sidebar="menu-item"
      data-slot="sidebar-menu-item"
    >
      {to ? (
        <Link to={to} {...componentProps} />
      ) : (
        <button {...componentProps} type="button" />
      )}
    </li>
  )
}

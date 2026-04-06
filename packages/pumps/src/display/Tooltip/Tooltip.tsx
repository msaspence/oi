'use client'

import type { ComponentProps, ReactNode } from 'react'

import { TooltipContent } from './TooltipContent.tsx'
import { TooltipRoot } from './TooltipRoot.tsx'
import { TooltipTrigger } from './TooltipTrigger.tsx'

export function Tooltip({
  asChild = false,
  children,
  className,
  open,
  tooltip,
  ...props
}: Omit<ComponentProps<typeof TooltipContent>, 'children'> & {
  asChild?: boolean
  children: ReactNode
  open?: boolean
  tooltip?: ReactNode
}) {
  if (!tooltip) return children

  return (
    <TooltipRoot open={open}>
      <TooltipTrigger asChild={asChild} className={className}>
        {children}
      </TooltipTrigger>
      <TooltipContent avoidCollisions={true} collisionPadding={12} {...props}>
        {tooltip}
      </TooltipContent>
    </TooltipRoot>
  )
}

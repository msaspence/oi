'use client'

import * as TooltipPrimitive from '@radix-ui/react-tooltip'
import type { ComponentProps } from 'react'

import { css } from '@msaspence/styled-system/css'

/**
 * Render a tooltip trigger element with button semantics and a fixed data-slot.
 *
 * @param props - Props forwarded to the underlying trigger element
 * @returns A React element used as the tooltip trigger
 */
export function TooltipTrigger(
  props: ComponentProps<typeof TooltipPrimitive.Trigger>,
) {
  return (
    <TooltipPrimitive.Trigger
      className={css({ cursor: 'pointer' })}
      data-slot="tooltip-trigger"
      type="button"
      {...props}
    />
  )
}

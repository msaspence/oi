import * as CollapsiblePrimitive from '@radix-ui/react-collapsible'
import type { ComponentProps } from 'react'

import { css } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

import { usePersistedState } from '../../hooks/index.ts'

export function Collapsible({
  className,
  defaultOpen = false,
  stateKey,
  ...props
}: Omit<ComponentProps<typeof CollapsiblePrimitive.Root>, 'className'> & {
  className?: SystemStyleObject
  stateKey?: string
}) {
  const [open, setOpen] = usePersistedState(stateKey, defaultOpen)
  return (
    <CollapsiblePrimitive.Root
      className={css(
        {
          overflow: 'hidden',
          width: 'full',
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: 'border',
          borderRadius: 'md',
          backgroundColor: 'background',
        },
        className,
      )}
      data-collapsible="icon"
      data-slot="collapsible"
      defaultOpen={defaultOpen}
      onOpenChange={setOpen}
      open={open}
      {...props}
    />
  )
}

import type { ComponentProps } from 'react'

import { Collapsible } from '../../navigation/Collapsible/Collapsible.tsx'
import { DebugTheme } from '../../theming/DebugTheme.tsx'

export type DebugInspectorCollapsibleProps = ComponentProps<typeof Collapsible>

export function DebugInspectorCollapsible(
  props: DebugInspectorCollapsibleProps,
) {
  return (
    <DebugTheme>
      <Collapsible {...props} />
    </DebugTheme>
  )
}

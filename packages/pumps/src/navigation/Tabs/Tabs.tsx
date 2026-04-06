'use client'

import * as TabsPrimitive from '@radix-ui/react-tabs'
import { type ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

import { usePersistedState } from '../../hooks/usePersistedState.ts'

export function Tabs({
  className,
  stateKey,
  defaultValue,
  value: valueProp,
  onValueChange,
  ...props
}: ComponentProps<typeof TabsPrimitive.Root> & { stateKey?: string }) {
  const [valueState, setValue] = usePersistedState(stateKey, defaultValue)
  const value = valueProp ?? (stateKey ? valueState : undefined)
  return (
    <TabsPrimitive.Root
      className={cx(
        css({ display: 'flex', flexDirection: 'column', gap: 2 }),
        className,
      )}
      data-slot="Tabs-root"
      defaultValue={defaultValue}
      onValueChange={(newValue) => {
        if (stateKey) setValue(newValue)
        onValueChange?.(newValue)
      }}
      value={value}
      {...props}
    />
  )
}

export { TabsContent } from './TabsContent.tsx'
export { TabsList } from './TabsList.tsx'
export { TabsTrigger } from './TabsTrigger.tsx'

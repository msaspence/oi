import * as SheetPrimitive from '@radix-ui/react-dialog'
import type { ComponentProps } from 'react'
import { createContext, useContext } from 'react'

export function SheetClose({
  ...props
}: ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

export const SheetContext = createContext<{
  onClose: () => void
  open: boolean
} | null>(null)

export function useSheetContext() {
  const context = useContext(SheetContext)
  if (!context) {
    throw new Error('useSheetContext must be used within a SheetProvider')
  }
  return context
}

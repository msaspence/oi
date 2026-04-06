import * as DialogPrimitive from '@radix-ui/react-dialog'
import type { ComponentProps } from 'react'

import { usePortalContainer } from '@msaspence/client-context'

export function DialogPortal({
  ...props
}: ComponentProps<typeof DialogPrimitive.Portal>) {
  const portalContainer = usePortalContainer()
  return (
    <DialogPrimitive.Portal
      container={portalContainer}
      data-slot="dialog-portal"
      {...props}
    />
  )
}

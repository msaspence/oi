import type { ReactNode } from 'react'

import { css } from '@msaspence/styled-system/css'

import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../../display/Dialog/Dialog.tsx'
import { Button } from './Button.tsx'

export type ConfirmationConfig =
  | string
  | {
      title?: string
      description?: string | ReactNode
      confirmLabel?: string
      cancelLabel?: string
      destructive?: boolean
    }
  | boolean

type NormalizedConfirmation = {
  title: string
  description?: string | ReactNode
  confirmLabel: string
  cancelLabel: string
  destructive: boolean
}

export type ConfirmationDialogProps = {
  pendingEvent: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement> | null
  onPendingEventChange: (
    event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement> | null,
  ) => void
  confirmation: ConfirmationConfig | undefined
  onConfirm?: (
    event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>,
  ) => void
}

export function ConfirmationDialog({
  pendingEvent,
  onPendingEventChange,
  confirmation,
  onConfirm,
}: ConfirmationDialogProps) {
  const normalizedConfirmation = normalizeConfirmation(confirmation)

  if (!normalizedConfirmation) return null
  const { title, description, confirmLabel, cancelLabel, destructive } =
    normalizedConfirmation

  const isOpen = pendingEvent !== null

  function handleConfirm() {
    onPendingEventChange(null)
    if (onConfirm && pendingEvent) {
      onConfirm(pendingEvent)
    }
  }

  function handleCancel() {
    onPendingEventChange(null)
  }

  return (
    <Dialog
      onOpenChange={(newIsOpen) => {
        if (!newIsOpen) onPendingEventChange(null)
      }}
      open={isOpen}
    >
      <DialogContent className={css({ '--dialog-content-width': '400px' })}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        {description && (
          <DialogBody>
            <DialogDescription>{description}</DialogDescription>
          </DialogBody>
        )}
        <DialogFooter>
          <DialogClose asChild>
            <Button onClick={handleCancel} variant="ghost">
              {cancelLabel}
            </Button>
          </DialogClose>
          <Button
            autoFocus
            color={destructive ? 'red' : undefined}
            onClick={handleConfirm}
            variant="solid"
          >
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
const defaultConfirmation = {
  title: 'Are you sure?',
  description: undefined,
  confirmLabel: 'Confirm',
  cancelLabel: 'Cancel',
  destructive: true,
}
function normalizeConfirmation(
  confirmation: ConfirmationConfig | undefined,
): NormalizedConfirmation | null {
  if (!confirmation) {
    return null
  }
  if (confirmation === true) {
    return defaultConfirmation
  }
  if (typeof confirmation === 'string') {
    return { ...defaultConfirmation, title: confirmation }
  }
  return { ...defaultConfirmation, ...confirmation }
}

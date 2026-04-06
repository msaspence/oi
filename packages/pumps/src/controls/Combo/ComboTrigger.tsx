import type { KeyboardEventHandler } from 'react'
import { forwardRef } from 'react'

import { PopoverTrigger } from '../../display/Popover.tsx'

export type ComboTriggerProps = {
  autoOpen?: boolean
  clearable?: boolean
  id?: string
  open: boolean
  onCharacterKey?: (char: string) => void
  onClear?: () => void
  onClose?: () => void
  onFocusVisible?: () => void
  onOpen?: () => void
  value?: string
} & Omit<React.ComponentProps<'button'>, 'onChange'>

export const ComboTrigger = forwardRef<HTMLButtonElement, ComboTriggerProps>(
  (
    {
      autoOpen = true,
      children,
      clearable,
      id,
      open,
      onCharacterKey,
      onClear,
      onClose,
      onFocusVisible,
      onOpen,
      value,
    }: ComboTriggerProps,
    ref,
  ) => {
    const handleKeyDown: KeyboardEventHandler<HTMLButtonElement> = (event) => {
      if (event.code === 'ArrowDown') {
        event.preventDefault()
      }
      if (clearable && event.code === 'Backspace') {
        onClear?.()
        onClose?.()
      }
    }

    const handleKeyUp: KeyboardEventHandler<HTMLButtonElement> = (event) => {
      if (
        (event.code === 'Tab' && !value && autoOpen) ||
        event.code === 'ArrowDown'
      ) {
        onFocusVisible?.()
        onOpen?.()
      }
      // Handle character keys when combo is closed
      if (!open && event.key.length === 1 && !event.metaKey && !event.ctrlKey) {
        onCharacterKey?.(event.key)
        onFocusVisible?.()
        onOpen?.()
      }
    }

    return (
      <PopoverTrigger
        aria-expanded={open}
        asChild
        id={id}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        ref={ref}
      >
        {children}
      </PopoverTrigger>
    )
  },
)

ComboTrigger.displayName = 'ComboTrigger'

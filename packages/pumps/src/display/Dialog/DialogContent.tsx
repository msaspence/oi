import * as DialogPrimitive from '@radix-ui/react-dialog'
import { XIcon } from 'lucide-react'
import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

import { DialogOverlay } from './DialogOverlay.tsx'
import { DialogPortal } from './DialogPortal.tsx'

export function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: ComponentProps<typeof DialogPrimitive.Content> & {
  showCloseButton?: boolean
}) {
  return (
    <DialogPortal data-slot="dialog-portal">
      <DialogOverlay />
      <DialogPrimitive.Content
        className={cx(
          css({
            position: 'fixed',
            zIndex: '51',
            top: '50%',
            left: '50%',
            overflow: 'hidden',
            width: 'var(--dialog-content-width, 100%)',
            maxWidth: 'calc(100% - 2rem)',
            // maxHeight: '90vh',
            border: '1px solid',
            borderColor: 'border',
            borderRadius: 'lg',
            '--animation-enter-translate-x': '-50%',
            '--animation-enter-translate-y': '-50%',
            '--animation-exit-translate-x': '-50%',
            '--animation-exit-translate-y': '-50%',
            background: 'background',
            backgroundColor: 'background',
            boxShadow: 'lg',
            sm: { maxWidth: 'xl' },
            transform: 'translate(-50%, -50%)',
            transitionDuration: 'fast',
            transitionProperty: 'all',
            _closed: {
              '--animation-exit-opacity': 0,
              '--animation-exit-scale': 0.95,
              '--animation-exit-translate-y': '-45%',
              animationStyle: 'exit',
            },
            _open: {
              '--animation-enter-opacity': 0,
              '--animation-enter-scale': 0.95,
              '--animation-enter-translate-y': '-45%',
              animationStyle: 'enter',
            },
          }),
          className,
        )}
        data-slot="dialog-content"
        {...props}
      >
        {showCloseButton && (
          <DialogPrimitive.Close
            className={css({
              position: 'absolute',
              top: '4',
              right: '4',
              borderRadius: 'xs',
              cursor: 'pointer',
              opacity: '0.7',
              transition: 'opacity',
              _disabled: { pointerEvents: 'none' },
              _focus: {
                outline: 'none',
                ring: '2px',
                ringColor: 'ring',
                ringOffset: '2px',
              },
              _hover: { opacity: '1' },
              _open: { backgroundColor: 'accent' },
              '& svg': {
                width: '4',
                height: '4',
                flexShrink: '0',
                pointerEvents: 'none',
              },
            })}
            data-slot="dialog-close"
          >
            <XIcon />
            <span className={css({ srOnly: true })}>Close</span>
          </DialogPrimitive.Close>
        )}
        <div
          className={css({
            display: 'flex',
            maxHeight: '90vh',
            flexDirection: 'column',
            alignItems: 'stretch',
            padding: 6,
            paddingBottom: 0,
            overflowY: 'auto',
          })}
        >
          {children}
        </div>
      </DialogPrimitive.Content>
    </DialogPortal>
  )
}

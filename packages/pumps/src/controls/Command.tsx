'use client'

import { Command as CommandPrimitive } from 'cmdk'
import { SearchIcon } from 'lucide-react'
import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../display/Dialog/Dialog.tsx'
import { LoadingSpinner } from '../states/LoadingSpinner/LoadingSpinner.tsx'

export function Command({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      className={cx(
        css({
          display: 'flex',
          overflow: 'hidden',
          width: 'full',
          maxHeight:
            'calc(var(--radix-popover-content-available-height) - var(--spacing-8))',
          flexDirection: 'column',
          borderRadius: 'md',
          backgroundColor: 'popover',
          color: 'popover-foreground',
        }),
        className,
      )}
      data-slot="command"
      {...props}
    />
  )
}

export function CommandDialog({
  title = 'Command Palette',
  description = 'Search for a command to run...',
  children,
  className,
  showCloseButton = true,
  ...props
}: ComponentProps<typeof Dialog> & {
  title?: string
  description?: string
  className?: string
  showCloseButton?: boolean
}) {
  return (
    <Dialog {...props}>
      <DialogHeader className="sr-only">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <DialogContent
        className={cx(css({ overflow: 'hidden', padding: '0' }), className)}
        showCloseButton={showCloseButton}
      >
        <Command
          className={css({
            '& [cmdk-group-heading]': {
              color: 'muted-foreground',
              fontWeight: 'medium',
              paddingX: '2',
            },
            '& [cmdk-group]': { paddingX: '2' },
            '& [cmdk-group]:not([hidden]) ~ [cmdk-group]': { paddingTop: '0' },
            '& [cmdk-input-wrapper] svg': { width: '5', height: '5' },
            '& [cmdk-input]': { height: '12' },
            '& [cmdk-item]': { paddingX: '2', paddingY: '3' },
            '& [cmdk-item] svg': { width: '5', height: '5' },
          })}
        >
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  )
}

export function CommandInput({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div
      className={css({
        display: 'flex',
        height: '9',
        alignItems: 'center',
        borderColor: 'border',
        borderBottom: '1px solid',
        gap: '2',
        paddingX: '3',
      })}
      data-slot="command-input-wrapper"
    >
      <SearchIcon
        className={css({
          width: '4',
          height: '4',
          flexShrink: '0',
          opacity: '0.5',
        })}
      />
      <CommandPrimitive.Input
        className={cx(
          css({
            display: 'flex',
            width: 'full',
            height: '10',
            borderRadius: 'md',
            backgroundColor: 'transparent',
            fontSize: 'sm',
            outline: 'none',
            paddingY: '3',
            _disabled: { cursor: 'not-allowed', opacity: '0.5' },
            _placeholder: { color: 'muted-foreground' },
          }),
          className,
        )}
        data-slot="command-input"
        {...props}
      />
    </div>
  )
}

export function CommandList({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      className={cx(
        css({ overflowX: 'hidden', overflowY: 'auto', scrollPaddingY: '1' }),
        className,
      )}
      data-slot="command-list"
      {...props}
    />
  )
}

export function CommandEmpty({
  ...props
}: ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      className={css({
        color: 'muted-foreground',
        fontSize: 'sm',
        paddingY: '6',
        textAlign: 'center',
      })}
      data-slot="command-empty"
      {...props}
    />
  )
}

export function CommandGroup({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      className={cx(
        css({
          overflow: 'hidden',
          padding: '1',
          color: 'foreground',
          '& [cmdk-group-heading]': {
            color: 'muted-foreground',
            fontSize: 'xs',
            fontWeight: 'medium',
            paddingX: '2',
            paddingY: '1.5',
          },
        }),
        className,
      )}
      data-slot="command-group"
      {...props}
    />
  )
}

export function CommandSeparator({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      className={cx(
        css({ height: '1px', backgroundColor: 'border', marginX: '-1' }),
        className,
      )}
      data-slot="command-separator"
      {...props}
    />
  )
}

export function CommandItem({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      className={cx(
        css({
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderRadius: 'sm',
          cursor: 'default',
          fontSize: 'sm',
          gap: '2',
          outline: 'none',
          paddingX: '2',
          paddingY: '1.5',
          userSelect: 'none',
          '& svg': {
            width: '4',
            height: '4',
            flexShrink: '0',
            pointerEvents: 'none',
          },
          '& svg:not([class*="text-"])': { color: 'muted-foreground' },
          '&[data-disabled="true"]': { opacity: '0.5', pointerEvents: 'none' },
          '&[data-selected="true"]': {
            backgroundColor: 'accent',
            color: 'accent-foreground',
          },
        }),
        className,
      )}
      data-slot="command-item"
      {...props}
    />
  )
}

export function CommandShortcut({
  className,
  ...props
}: ComponentProps<'span'>) {
  return (
    <span
      className={cx(
        css({
          marginLeft: 'auto',
          color: 'muted-foreground',
          fontSize: 'xs',
          letterSpacing: 'widest',
        }),
        className,
      )}
      data-slot="command-shortcut"
      {...props}
    />
  )
}

export function CommandLoading() {
  return (
    <CommandPrimitive.Loading>
      <LoadingSpinner className={css({ marginY: 4 })} size="sm" />
    </CommandPrimitive.Loading>
  )
}

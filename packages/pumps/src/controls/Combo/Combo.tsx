import type { ReactNode } from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { css } from '@msaspence/styled-system/css'

import { Popover, PopoverContent } from '../../display/Popover.tsx'
import { focusNext, focusPrevious } from '../../dom/index.ts'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandList,
  CommandLoading,
} from '../Command.tsx'
import { ComboItem } from './ComboItem.tsx'
import { ComboTrigger } from './ComboTrigger.tsx'

export type ComboProps = {
  autoOpen?: boolean
  children?: ReactNode
  clearable?: boolean
  defaultValue?: string
  id?: string
  value?: string
  name?: string
  onChange?: (value: string) => void
  options?: { value: string; label: string }[]
  optionsLoading?: boolean
  placeholder?: string
  renderTrigger: (props: {
    visiblyFocused: boolean
    onClear: () => void
    value?: string
    label?: string
  }) => ReactNode
  searchEmpty?: string
  searchPlaceholder?: string
}
/**
 * A searchable combo box (select) component that allows users to select from a list of options.
 * Features include keyboard navigation, search functionality, and the ability to open the dropdown
 * by typing a character when the combo is focused.
 *
 * @param clearable - Whether the user can clear the selected value
 * @param id - HTML id attribute for the trigger button
 * @param value - Currently selected value
 * @param name - Name attribute for form integration
 * @param onChange - Callback when selection changes
 * @param options - Array of value/label pairs to display
 * @param placeholder - Text shown when no value is selected
 * @param optionsLoading - Whether options are being loaded
 * @param searchEmpty - Message shown when search returns no results
 * @param searchPlaceholder - Placeholder text for the search input
 */
export function Combo({
  autoOpen = true,
  clearable,
  defaultValue,
  id,
  value: propValue,
  name,
  onChange,
  options,
  optionsLoading,
  renderTrigger,
  searchEmpty = 'No results found',
  searchPlaceholder = 'Search options...',
}: ComboProps) {
  const [stateValue, setStateValue] = useState<string>(defaultValue ?? '')
  const value = propValue ?? stateValue
  const [open, _setOpen] = useState(false)
  const [visiblyFocused, setVisiblyFocused] = useState(false) // This boolean is used to track when the Combo is open but the button is not actually focused
  const [searchValue, setSearchValue] = useState<string>('')
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const setOpen = useCallback((isOpen: boolean) => {
    _setOpen(isOpen)
    if (isOpen) setVisiblyFocused(true)
    timeoutRef.current = setTimeout(() => {
      if (!isOpen) {
        setSearchValue('') // Clear search when closing
        setVisiblyFocused(false) // This delay helps ensure no flash of unfocused border between open and focus
      }
    }, 300)
  }, [])
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)
  const contentRef = useRef<HTMLDivElement>(null)
  const selectedItemRef = useRef<HTMLDivElement>(null)
  const commandInputRef = useRef<HTMLInputElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const handleChange = (newValue: string) => {
    setStateValue(newValue)
    onChange?.(newValue)
  }
  const handleClear = () => handleChange?.('')
  const valueLabel = useMemo(() => {
    if (value) {
      const matchedOption = options?.find((option) => option.value === value)
      if (matchedOption) return matchedOption.label
    }
    return undefined
  }, [options, value])
  const handleCharacterKey = useCallback((event: KeyboardEvent) => {
    if (
      document.activeElement === triggerRef.current &&
      event.key?.length === 1 &&
      !event.metaKey &&
      !event.ctrlKey &&
      document.activeElement !== commandInputRef.current
    ) {
      setSearchValue((value) => `${value}${event.key}`)
    }
  }, [])

  // This event handler helps speed up the 300ms delay on blurring the Combo
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        contentRef.current &&
        event.target &&
        !contentRef.current.contains(event.target as Node)
      ) {
        setVisiblyFocused(false)
      }
    }
    document.addEventListener('keydown', handleCharacterKey)
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('keydown', handleCharacterKey)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [handleCharacterKey])

  return (
    <Popover onOpenChange={setOpen} open={open}>
      <ComboTrigger
        autoOpen={autoOpen}
        clearable={!!clearable}
        id={id ?? name}
        onClear={handleClear}
        onClose={handleClose}
        onFocusVisible={() => setVisiblyFocused(true)}
        onOpen={handleOpen}
        open={open}
        ref={triggerRef}
        value={value}
      >
        {renderTrigger({
          visiblyFocused,
          onClear: handleClear,
          value,
          label: valueLabel,
        })}
      </ComboTrigger>
      <PopoverContent
        align="start"
        className={css.raw({ minWidth: '200px', padding: '0' })}
        onOpenAutoFocus={(event) => {
          // Prevent default focus behavior that selects all text
          if (searchValue && commandInputRef.current) {
            event.preventDefault()
            commandInputRef.current.focus()
            // Move cursor to end instead of selecting all text
            const length = searchValue.length
            commandInputRef.current.setSelectionRange(length, length)
          }
          requestAnimationFrame(() => selectedItemRef.current?.scrollIntoView())
        }}
        ref={contentRef}
        showArrow={false}
        showCloseIcon={false}
        sideOffset={8}
      >
        <Command defaultValue={value}>
          <CommandInput
            onKeyDown={(event) => {
              if (event.code === 'Tab') {
                setVisiblyFocused(false)
                if (event.shiftKey) {
                  setTimeout(() => focusPrevious(triggerRef.current), 10)
                } else {
                  setTimeout(() => focusNext(triggerRef.current), 10)
                }
              }
              if (
                event.code === 'Backspace' &&
                (event.metaKey || event.ctrlKey) &&
                searchValue === ''
              ) {
                handleClear()
                setOpen(false)
              }
            }}
            onValueChange={setSearchValue}
            placeholder={searchPlaceholder}
            ref={commandInputRef}
            value={searchValue}
          />
          <CommandList>
            {optionsLoading ? (
              <CommandLoading />
            ) : (
              <CommandEmpty>{searchEmpty}</CommandEmpty>
            )}
            <CommandGroup>
              {options?.map(({ value: optionValue, label }) => (
                <ComboItem
                  isSelected={value === optionValue}
                  key={optionValue}
                  label={label}
                  onMouseDown={() => {
                    setVisiblyFocused(true)
                  }}
                  onSelect={(currentValue) => {
                    handleChange?.(currentValue === value ? '' : currentValue)
                    handleClose()
                    setVisiblyFocused(true)
                  }}
                  ref={optionValue === value ? selectedItemRef : undefined}
                  value={optionValue}
                />
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

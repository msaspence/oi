import { CheckIcon } from 'lucide-react'
import { forwardRef } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

import { CommandItem } from '../Command.tsx'

/**
 * Individual item component for the Combo dropdown list. Displays a check icon
 * when selected and handles selection events.
 *
 * @internal This component is used internally by the Combo component
 */
export type ComboItemProps = {
  value: string
  label: string
  isSelected: boolean
  onSelect?: (value: string) => void
  onMouseDown?: () => void
} & Omit<
  React.ComponentProps<typeof CommandItem>,
  'onSelect' | 'value' | 'keywords'
>

export const ComboItem = forwardRef<HTMLDivElement, ComboItemProps>(
  (
    {
      value,
      label,
      isSelected,
      onSelect,
      onMouseDown,
      ...props
    }: ComboItemProps,
    ref,
  ) => {
    const handleSelect = (currentValue: string) => {
      onSelect?.(currentValue)
    }

    return (
      <CommandItem
        key={value}
        keywords={[label]}
        onMouseDown={onMouseDown}
        onSelect={handleSelect}
        ref={ref}
        value={value}
        {...props}
      >
        <span
          className={css({
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          })}
        >
          {label}
        </span>
        <CheckIcon
          className={cx(
            css({ width: '4', height: '4', marginRight: '2' }),
            isSelected ? css({ opacity: '1' }) : css({ opacity: '0' }),
          )}
        />
      </CommandItem>
    )
  },
)

ComboItem.displayName = 'ComboItem'

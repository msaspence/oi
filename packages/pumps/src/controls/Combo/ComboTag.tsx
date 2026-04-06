import { PlusIcon } from 'lucide-react'
import { useMemo } from 'react'

import { Tag } from '../../display/Tag/Tag.tsx'
import { Combo } from './Combo.tsx'

export function ComboTag({
  addLabel,
  onChange,
  options,
  searchEmpty,
  searchPlaceholder,
  size = 'sm',
  values,
  value,
}: {
  addLabel?: string
  searchEmpty?: string
  searchPlaceholder?: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  onChange?: (setState: (value: string[]) => string[]) => void
  options?: { value: string; label: string }[]
  values: string[]
  value?: string
}) {
  const label = useMemo(() => {
    return options?.find((option) => option.value === value)?.label
  }, [options, value])
  const possibleOptions = useMemo(() => {
    return options?.filter(
      (option) => !values.includes(option.value) && option.value !== value,
    )
  }, [options, value, values])

  return (
    <Combo
      autoOpen={false}
      onChange={(newValue) => {
        const existingPosition = values.indexOf(value || '')
        onChange?.((existingValues) => {
          if (existingPosition > -1) {
            const newValues = [...existingValues]
            newValues[existingPosition] = newValue
            return newValues
          }
          return [...existingValues, newValue]
        })
      }}
      options={possibleOptions}
      renderTrigger={() => (
        <Tag
          icon={label ? undefined : <PlusIcon />}
          onRemove={() => {
            if (value) {
              onChange?.((existingValues) =>
                existingValues.filter((v) => v !== value),
              )
            }
          }}
          removable={!!value}
          size={size}
          variant={label ? 'outline' : 'solid'}
        >
          {label ?? addLabel ?? 'Add'}
        </Tag>
      )}
      searchEmpty={searchEmpty}
      searchPlaceholder={searchPlaceholder}
      value={''}
    />
  )
}

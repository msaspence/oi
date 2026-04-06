import { useState } from 'react'

import { css, cva, cx } from '@msaspence/styled-system/css'

import { Combo } from './Combo.tsx'
import { ComboTag } from './ComboTag.tsx'

export function ComboTags({
  addLabel = 'Add',
  className,
  defaultValue,
  onChange,
  options,
  placeholder,
  searchPlaceholder,
  searchEmpty,
  size = 'md',
  value: propValues,
}: {
  addLabel?: string
  className?: string
  defaultValue?: string[]
  name?: string
  onChange?: (value: string[]) => void
  options?: { value: string; label: string }[]
  placeholder?: string
  searchEmpty?: string
  searchPlaceholder?: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  value?: string[]
}) {
  const [stateValues, setStateValues] = useState<string[]>(
    propValues ?? defaultValue ?? [],
  )
  const values = propValues ?? stateValues
  const handleChange = (setState: (value: string[]) => string[]) => {
    setStateValues((prevValues) => {
      const newValues = setState(prevValues)
      onChange?.(newValues)
      return newValues
    })
  }

  return (
    <div
      className={cx(
        css({
          display: 'inline-flex',
          overflow: 'visible',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 4,
        }),
        className,
      )}
    >
      {(placeholder || (values && values.length > 0)) && (
        <div
          className={css({
            display: 'inline-flex',
            alignItems: 'center',
            gap: 2,
          })}
        >
          {values && values.length > 0 ? (
            values?.map((value, index) => (
              <ComboTag
                key={index}
                onChange={handleChange}
                options={options}
                searchEmpty={searchEmpty}
                searchPlaceholder={searchPlaceholder}
                size={size}
                value={value}
                values={values}
              />
            ))
          ) : (
            <Combo
              autoOpen={false}
              onChange={(newValue) => {
                handleChange((existingValues) => {
                  return [...existingValues, newValue]
                })
              }}
              options={options}
              renderTrigger={() => (
                <span className={placeholderStyles({ size })}>
                  {placeholder}
                </span>
              )}
              searchEmpty={searchEmpty}
              searchPlaceholder={searchPlaceholder}
            />
          )}
        </div>
      )}
      <ComboTag
        addLabel={addLabel}
        onChange={handleChange}
        options={options}
        searchEmpty={searchEmpty}
        searchPlaceholder={searchPlaceholder}
        size={size}
        values={values}
      />
    </div>
  )
}

const placeholderStyles = cva({
  base: { color: 'muted-foreground', cursor: 'pointer' },
  variants: {
    size: {
      xs: { fontSize: 'xs' },
      sm: { fontSize: 'sm' },
      md: { fontSize: 'md' },
      lg: { fontSize: 'lg' },
    },
  },
})

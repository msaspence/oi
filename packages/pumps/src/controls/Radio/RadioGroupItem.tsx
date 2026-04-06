import { css, cva } from '@msaspence/styled-system/css'

import { RadioGroupToggle } from './RadioGroupToggle.tsx'

export function RadioGroupItem({
  value,
  label,
  hint,
  size,
  autoFocus,
}: {
  value: string
  label: string
  hint?: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  autoFocus?: boolean
}) {
  return (
    <div className={styles({ size })}>
      <RadioGroupToggle
        autoFocus={autoFocus}
        id={value}
        size={size}
        value={value}
      />
      <div
        className={css({ display: 'flex', flexDirection: 'column', gap: 1 })}
      >
        <label className={labelStyles({ size })} htmlFor={value}>
          {label}
        </label>
        {hint && (
          <span
            className={css({
              color: 'muted-foreground',
              fontSize: 'sm',
              lineHeight: 'tight',
            })}
          >
            {hint}
          </span>
        )}
      </div>
    </div>
  )
}

const labelStyles = cva({
  base: {
    cursor: 'pointer',
    fontWeight: 'medium',
    lineHeight: 'none',
    userSelect: 'none',
    _peerDisabled: { cursor: 'not-allowed', opacity: 0.7 },
  },
  variants: {
    size: {
      xs: { fontSize: 'xs' },
      sm: { fontSize: 'sm' },
      md: { fontSize: 'md' },
      lg: { fontSize: 'lg' },
    },
  },
})

const styles = cva({
  base: { display: 'flex', alignItems: 'center' },
  variants: {
    size: { xs: { gap: 1 }, sm: { gap: 1.5 }, md: { gap: 2 }, lg: { gap: 2 } },
  },
})

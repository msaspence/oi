import { FlagIcon } from 'lucide-react'

import { css, cva, cx } from '@msaspence/styled-system/css'

import { Tooltip } from '../../display/Tooltip/index.ts'

const priorityStyles = cva({
  base: { display: 'inline' },
  variants: {
    priority: {
      low: { color: 'slate.500' },
      normal: { color: 'blue.500' },
      high: { color: 'orange.500' },
      critical: { color: 'red.500' },
    },
    size: {
      xs: { width: 3, height: 3 },
      sm: { width: 4, height: 4 },
      md: { width: 5, height: 5 },
      lg: { width: 6, height: 6, lineHeight: 1 },
    },
  },
  defaultVariants: { size: 'sm' },
})

const labelStyles = cva({
  base: {},
  variants: {
    size: {
      xs: { fontSize: 'xs' },
      sm: { fontSize: 'sm' },
      md: { fontSize: 'md' },
      lg: { fontSize: 'lg' },
    },
  },
  defaultVariants: { size: 'sm' },
})

const LABEL = {
  low: 'Low',
  normal: 'Normal',
  high: 'High',
  critical: 'Critical',
}

export function Priority({
  className,
  priority = 'normal',
  size = 'sm',
  showLabel = false,
}: {
  className?: string
  showLabel?: boolean
  priority?: 'low' | 'normal' | 'high' | 'critical'
  size?: 'xs' | 'sm' | 'md' | 'lg'
}) {
  return (
    <Tooltip tooltip={!showLabel && `${LABEL[priority]} priority`}>
      <div className={css({ display: 'flex', alignItems: 'center', gap: 1 })}>
        <FlagIcon
          className={cx(priorityStyles({ priority, size }), className)}
        />
        {showLabel && (
          <span className={labelStyles({ size })}>{LABEL[priority]}</span>
        )}
      </div>
    </Tooltip>
  )
}

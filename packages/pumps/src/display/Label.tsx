import * as LabelPrimitive from '@radix-ui/react-label'
import type { ComponentProps } from 'react'

import { css, cva } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

const labelStyles = cva({
  base: {
    display: 'flex',
    alignItems: 'center',
    fontSize: 'sm',
    fontWeight: '600',
    gap: '2',
    _groupDisabled: { opacity: '0.5', pointerEvents: 'none' },
    _peerDisabled: { cursor: 'not-allowed', opacity: '0.5' },
  },
  variants: {
    type: { default: { cursor: 'pointer' }, radio: { cursor: 'default' } },
    size: {
      xs: { fontSize: 'xs' },
      sm: { fontSize: 'sm' },
      md: { fontSize: 'md' },
      lg: { fontSize: 'lg' },
    },
  },
})

export function Label({
  className,
  type,
  size,
  ...props
}: Omit<ComponentProps<typeof LabelPrimitive.Root>, 'className'> & {
  className?: SystemStyleObject
  type?: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
}) {
  return (
    <LabelPrimitive.Root
      className={css(
        labelStyles.raw({ type: type === 'radio' ? 'radio' : 'default', size }),
        className,
      )}
      data-slot="Label-root"
      {...props}
    />
  )
}

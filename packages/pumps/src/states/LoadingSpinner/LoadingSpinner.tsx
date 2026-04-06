import { Loader2 } from 'lucide-react'
import type { ReactNode } from 'react'

import { cva, cx } from '@msaspence/styled-system/css'

const spinnerVariants = cva({
  base: { alignItems: 'center', justifyContent: 'center', gap: 1 },
  variants: { show: { true: { display: 'flex' }, false: { display: 'none' } } },
  defaultVariants: { show: true },
})

const loaderVariants = cva({
  base: { display: 'inline-block', animation: 'spin' },
  variants: {
    size: {
      xs: { width: '4', height: '4' },
      sm: { width: '6', height: '6' },
      md: { width: '8', height: '8' },
      lg: { width: '12', height: '12' },
    },
  },
  defaultVariants: { size: 'md' },
})

interface SpinnerContentProps {
  size?: 'xs' | 'sm' | 'md' | 'lg'
  show?: boolean
  className?: string
  children?: ReactNode
}

export function LoadingSpinner({
  size,
  show,
  children,
  className,
}: SpinnerContentProps) {
  return (
    <span
      aria-busy="true"
      aria-label={children ? undefined : 'Loading'}
      className={cx(spinnerVariants({ show }), className)}
      role="progressbar"
    >
      <Loader2 className={cx(loaderVariants({ size }))} />
      {children}
    </span>
  )
}

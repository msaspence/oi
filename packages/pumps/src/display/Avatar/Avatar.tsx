import { Root } from '@radix-ui/react-avatar'
import { memo } from 'react'

import { cva, cx } from '@msaspence/styled-system/css'

import { Tooltip } from '../Tooltip/Tooltip.tsx'
import { AvatarFallback } from './AvatarFallback.tsx'
import { AvatarImage } from './AvatarImage.tsx'

export const Avatar = memo(function Avatar({
  alt,
  className,
  src,
  fallback,
  size = 'sm',
  tooltip,
  ...props
}: React.ComponentProps<typeof Root> & {
  alt?: string
  fallback: React.ReactNode
  size?: 'xs' | 'sm' | 'md' | 'lg'
  src?: string | null
  tooltip?: string
}) {
  return (
    <Tooltip tooltip={tooltip ?? alt}>
      <Root
        className={cx(className, styles({ size, tooltip: !!(tooltip ?? alt) }))}
        data-slot="avatar"
        {...props}
      >
        {src && <AvatarImage alt={alt} src={src} />}
        <AvatarFallback>{fallback}</AvatarFallback>
      </Root>
    </Tooltip>
  )
})
Avatar.displayName = 'Avatar'

const styles = cva({
  base: {
    position: 'relative',
    display: 'flex',
    overflow: 'hidden',

    flexShrink: '0',
    borderRadius: 'full',
  },
  variants: {
    tooltip: { true: { cursor: 'pointer' } },
    size: {
      xs: { width: 4, height: 4 },
      sm: { width: 8, height: 8 },
      md: { width: 12, height: 12 },
      lg: { width: 16, height: 16 },
    },
  },
})

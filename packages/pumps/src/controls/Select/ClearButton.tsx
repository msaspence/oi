import { ChevronDownIcon, CircleXIcon } from 'lucide-react'
import type { MouseEventHandler } from 'react'

import { css, cva, cx } from '@msaspence/styled-system/css'

export function ClearButton({
  clearable,
  onClear,
  size = 'sm',
}: {
  clearable: boolean
  onClear?: () => void
  size?: 'xs' | 'sm' | 'md' | 'lg'
}) {
  const handleMouseDown: MouseEventHandler<SVGSVGElement> = (event) => {
    event.preventDefault()
    event.stopPropagation()
  }

  const handleClick: MouseEventHandler<SVGSVGElement> = (event) => {
    event.preventDefault()
    event.stopPropagation()
    onClear?.()
  }

  if (!clearable) {
    return (
      <ChevronDownIcon
        className={cx(styles({ size }), css({ opacity: '0.5' }))}
      />
    )
  }

  return (
    <CircleXIcon
      className={styles({ size })}
      onClick={handleClick}
      onMouseDown={handleMouseDown}
    />
  )
}
const styles = cva({
  base: { flexShrink: 0, '&&': { pointerEvents: 'all' } },
  variants: {
    size: {
      lg: { width: 5, height: 5, marginLeft: 3 },
      md: { width: '18px', height: '18px', marginLeft: 2.5 },
      sm: { width: 4, height: 4, marginLeft: 2 },
      xs: { width: 3, height: 3, marginLeft: 1.5 },
    },
  },
})

import type { ComponentProps } from 'react'

import { css, cva, cx } from '@msaspence/styled-system/css'

export type SuggestionsProps = ComponentProps<'div'> & {
  orientation?: 'horizontal' | 'vertical'
}
const styles = cva({
  base: {
    display: 'flex',
    width: 'max-content',
    minWidth: 'full',
    flexWrap: 'nowrap',
    alignItems: 'flex-start',
    gap: 2,
    paddingX: 2,
    paddingY: 1,
  },
  variants: {
    orientation: {
      horizontal: { flexDirection: 'row' },
      vertical: { flexDirection: 'column' },
    },
  },
})
export function Suggestions({
  className,
  children,
  orientation,
  ...props
}: SuggestionsProps) {
  return (
    <div
      className={cx(
        css({
          minWidth: 'full',
          paddingBottom: 2,
          // @ts-expect-error - msOverflowStyle is a valid CSS property
          msOverflowStyle: 'none',
          overflowX: 'auto',
          scrollbarWidth: 'none',
          touchAction: 'pan-x',
          whiteSpace: 'nowrap',
          '&::-webkit-scrollbar': { display: 'none' },
        }),
        className,
      )}
      data-slot="Suggestions-root"
      {...props}
    >
      <div className={styles({ orientation })}>{children}</div>
    </div>
  )
}

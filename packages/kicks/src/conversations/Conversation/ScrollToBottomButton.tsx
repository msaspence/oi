import { ArrowDownIcon } from 'lucide-react'
import type { ComponentProps } from 'react'

import { Button } from '@msaspence/pumps'
import { css, cva, cx } from '@msaspence/styled-system/css'
export type ConversationScrollButtonProps = ComponentProps<typeof Button>

const styles = cva({
  base: {
    bottom: 4,
    overflow: 'visible',
    height: 0,
    justifyContent: 'center',
    marginX: 'auto',
    transition: 'opacity 0.3s ease',
  },
  variants: { isAtBottom: { true: { opacity: 0 }, false: { opacity: 1 } } },
})
export function ScrollToBottomButton({
  className,
  isAtBottom,
  onClick,
  ...props
}: ConversationScrollButtonProps & {
  isAtBottom: boolean
  onClick: () => void
}) {
  return (
    <div
      className={styles({ isAtBottom })}
      data-component="ScrollToBottomButton"
    >
      <Button
        aria-label="Scroll to bottom"
        className={cx(
          css({
            display: 'block',
            borderRadius: 'full',
            marginX: 'auto',
            transform: 'translateY(calc(-100% - 16px))',
          }),
          className,
        )}
        icon={<ArrowDownIcon />}
        onClick={onClick}
        rounded
        type="button"
        variant="outline"
        {...props}
      />
    </div>
  )
}

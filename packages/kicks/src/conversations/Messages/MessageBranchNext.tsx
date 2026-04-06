import { ChevronRightIcon } from 'lucide-react'
import type { ComponentProps } from 'react'

import { Button } from '@msaspence/pumps'

import { useMessageBranch } from './MessageBranchContext.tsx'

export type MessageBranchNextProps = ComponentProps<typeof Button>

export function MessageBranchNext({
  children,
  iconEnd,
  onClick,
  ...props
}: MessageBranchNextProps) {
  const { goToNext, totalBranches } = useMessageBranch()

  return (
    <Button
      aria-label="Next branch"
      disabled={totalBranches <= 1}
      iconEnd={iconEnd ?? (!children ? <ChevronRightIcon /> : undefined)}
      onClick={(event) => {
        onClick?.(event)
        goToNext()
      }}
      size="sm"
      type="button"
      variant="ghost"
      {...props}
    >
      {children}
    </Button>
  )
}

import { ChevronLeftIcon } from 'lucide-react'
import type { ComponentProps } from 'react'

import { Button } from '@msaspence/pumps'

import { useMessageBranch } from './MessageBranchContext.tsx'

export type MessageBranchPreviousProps = ComponentProps<typeof Button>

export function MessageBranchPrevious({
  children,
  icon,
  ...props
}: MessageBranchPreviousProps) {
  const { goToPrevious, totalBranches } = useMessageBranch()

  return (
    <Button
      aria-label="Previous branch"
      disabled={totalBranches <= 1}
      icon={icon ?? (!children ? <ChevronLeftIcon /> : undefined)}
      onClick={goToPrevious}
      size="sm"
      type="button"
      variant="ghost"
      {...props}
    >
      {children}
    </Button>
  )
}

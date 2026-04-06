import type { HTMLAttributes } from 'react'

import { ButtonGroupText } from '@msaspence/pumps'
import { css, cx } from '@msaspence/styled-system/css'

import { useMessageBranch } from './MessageBranchContext.tsx'

export type MessageBranchPageProps = HTMLAttributes<HTMLSpanElement>

export function MessageBranchPage({
  className,
  ...props
}: MessageBranchPageProps) {
  const { currentBranch, totalBranches } = useMessageBranch()

  return (
    <ButtonGroupText
      className={cx(
        css({
          border: 'none',
          backgroundColor: 'transparent',
          boxShadow: 'none',
          color: 'muted.foreground',
        }),
        className,
      )}
      {...props}
    >
      {currentBranch + 1} of {totalBranches}
    </ButtonGroupText>
  )
}

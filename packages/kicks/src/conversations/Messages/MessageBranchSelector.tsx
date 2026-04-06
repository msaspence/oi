import type { HTMLAttributes } from 'react'

import { ButtonGroup } from '@msaspence/pumps'
import { css, cx } from '@msaspence/styled-system/css'

import { useMessageBranch } from './index.ts'

export type MessageBranchSelectorProps = HTMLAttributes<HTMLDivElement>

export function MessageBranchSelector({
  className,
  ...props
}: MessageBranchSelectorProps) {
  const { totalBranches } = useMessageBranch()

  // Don't render if there's only one branch
  if (totalBranches <= 1) {
    return null
  }

  return (
    <ButtonGroup
      className={cx(
        css({
          '& > *:not(:first-of-type)': {
            borderBottomLeftRadius: 'md',
            borderTopLeftRadius: 'md',
          },
          '& > *:not(:last-of-type)': {
            borderBottomRightRadius: 'md',
            borderTopRightRadius: 'md',
          },
        }),
        className,
      )}
      orientation="horizontal"
      {...props}
    />
  )
}

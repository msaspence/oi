import type { HTMLAttributes, ReactElement } from 'react'
import { useState } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

import {
  MessageBranchContext,
  type MessageBranchContextType,
} from './MessageBranchContext.tsx'

export type MessageBranchProps = HTMLAttributes<HTMLDivElement> & {
  defaultBranch?: number
  onBranchChange?: (branchIndex: number) => void
}

export function MessageBranch({
  defaultBranch = 0,
  onBranchChange,
  className,
  ...props
}: MessageBranchProps) {
  const [currentBranch, setCurrentBranch] = useState(defaultBranch)
  const [branches, setBranches] = useState<ReactElement[]>([])

  const handleBranchChange = (newBranch: number) => {
    setCurrentBranch(newBranch)
    onBranchChange?.(newBranch)
  }

  const goToPrevious = () => {
    if (branches.length === 0) return
    const newBranch =
      currentBranch > 0 ? currentBranch - 1 : branches.length - 1
    handleBranchChange(newBranch)
  }

  const goToNext = () => {
    if (branches.length === 0) return
    const newBranch =
      currentBranch < branches.length - 1 ? currentBranch + 1 : 0
    handleBranchChange(newBranch)
  }

  const contextValue: MessageBranchContextType = {
    currentBranch,
    totalBranches: branches.length,
    goToPrevious,
    goToNext,
    branches,
    setBranches,
  }

  return (
    <MessageBranchContext.Provider value={contextValue}>
      <div
        className={cx(
          css({
            display: 'grid',
            width: 'full',
            gap: '2',
            '& > div': { paddingBottom: 0 },
          }),
          className,
        )}
        {...props}
      />
    </MessageBranchContext.Provider>
  )
}

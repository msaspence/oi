import type { HTMLAttributes, ReactElement, ReactNode } from 'react'
import { useEffect, useMemo } from 'react'

import { cva } from '@msaspence/styled-system/css'

import { useMessageBranch } from './MessageBranchContext.tsx'

export type MessageBranchContentProps = HTMLAttributes<HTMLDivElement>

export const styles = cva({
  base: { overflow: 'hidden', gap: '2', '& > div': { paddingBottom: 0 } },
  variants: {
    visible: { true: { display: 'grid' }, false: { display: 'none' } },
  },
})

export function MessageBranchContent({
  children,
  ...props
}: MessageBranchContentProps) {
  const { currentBranch, setBranches, branches } = useMessageBranch()
  const childrenArray = useMemo<ReactNode[]>(
    () => (Array.isArray(children) ? children : [children]),
    [children],
  )

  // Use useEffect to update branches when they change
  useEffect(() => {
    if (branches.length !== childrenArray.length) {
      setBranches(childrenArray as ReactElement[])
    }
  }, [childrenArray, branches, setBranches])

  return childrenArray.map((branch, index) => {
    const branchElement = branch as ReactElement | null

    return (
      <div
        className={styles({ visible: index === currentBranch })}
        key={branchElement?.key ?? index}
        {...props}
      >
        {branch}
      </div>
    )
  })
}

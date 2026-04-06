import type { ReactNode } from 'react'

import { css } from '@msaspence/styled-system/css'

export function Sidebar({ children }: { children: ReactNode }) {
  return (
    <div
      className={css({
        display: 'flex',
        height: 'full',
        flexDirection: 'column',
      })}
    >
      {children}
    </div>
  )
}

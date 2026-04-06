import type { ReactNode } from 'react'

import { css } from '@msaspence/styled-system/css'

export function DialogBody({ children }: { children: ReactNode }) {
  return (
    <div className={css({ paddingBottom: 6 })} data-component="DialogBody">
      {children}
    </div>
  )
}

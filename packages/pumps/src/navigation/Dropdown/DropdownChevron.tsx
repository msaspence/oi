import { ChevronLeftIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { css } from '@msaspence/styled-system/css'

export function DropdownChevron({ children }: { children?: ReactNode }) {
  return (
    <div
      className={css({ transition: 'transform 200ms ease-in-out' })}
      data-slot="chevron"
    >
      {children ?? <ChevronLeftIcon />}
    </div>
  )
}

import type { ReactNode } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

import {
  SidebarLayout,
  SidebarLayoutInset,
  SidebarLayoutSidebar,
} from '../SidebarLayout/index.ts'

export function PageSidebarLayout({
  children,
  className,
  sidebar,
}: {
  className?: string
  children: ReactNode
  sidebar?: ReactNode
}) {
  return (
    <SidebarLayout
      className={cx(
        css({
          columnGap: 2,
          paddingInline: 4,
          rowGap: 2,
          sm: { marginTop: 8, columnGap: 4, paddingInline: 8 },
        }),
        className,
      )}
    >
      {sidebar && <SidebarLayoutSidebar sticky>{sidebar}</SidebarLayoutSidebar>}
      <SidebarLayoutInset>{children}</SidebarLayoutInset>
    </SidebarLayout>
  )
}

import type { ReactNode } from 'react'

import { css } from '@msaspence/styled-system/css'

import {
  SidebarLayout,
  SidebarLayoutInset,
  SidebarLayoutSidebar,
} from '../SidebarLayout/index.ts'

export function AppSidebarLayout({
  children,
  sidebar,
}: {
  children: ReactNode
  sidebar?: ReactNode
}) {
  return (
    <SidebarLayout scrollColumns>
      {sidebar && <SidebarLayoutSidebar>{sidebar}</SidebarLayoutSidebar>}
      <SidebarLayoutInset className={css({ paddingX: 4, paddingY: 2 })}>
        {children}
      </SidebarLayoutInset>
    </SidebarLayout>
  )
}

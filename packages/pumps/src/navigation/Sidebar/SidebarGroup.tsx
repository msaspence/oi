import type { ReactNode } from 'react'

import { SidebarGroupContent } from './SidebarGroupContent.tsx'
import { SidebarGroupRoot } from './SidebarGroupRoot.tsx'
import { SidebarGroupTitle } from './SidebarGroupTitle.tsx'

export function SidebarGroup({
  children,
  title,
}: {
  children: ReactNode
  title?: string
}) {
  return (
    <SidebarGroupRoot>
      {title && <SidebarGroupTitle>{title}</SidebarGroupTitle>}
      <SidebarGroupContent>{children}</SidebarGroupContent>
    </SidebarGroupRoot>
  )
}

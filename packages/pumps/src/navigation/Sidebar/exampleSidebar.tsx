import { CalculatorIcon } from 'lucide-react'

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarLogo,
  SidebarMenu,
  SidebarMenuItem,
  SidebarSubMenu,
  SidebarSubMenuItem,
} from './index.ts'

export function exampleSidebar() {
  return (
    <Sidebar>
      <SidebarHeader icon={<CalculatorIcon />} title="MySidebar" />
      <SidebarContent>
        <SidebarGroup title="Group Title">
          <SidebarMenu>
            <SidebarMenuItem to="/item1">Menu Item 1</SidebarMenuItem>
            <SidebarMenuItem to="/item2">Menu Item 2</SidebarMenuItem>
            <SidebarSubMenu>
              <SidebarSubMenuItem to="/sub-item-a">
                Sub Menu Item A
              </SidebarSubMenuItem>
              <SidebarSubMenuItem to="/sub-item-b">
                Sub Menu Item B
              </SidebarSubMenuItem>
              <SidebarSubMenuItem to="/sub-item-c">
                Sub Menu Item C
              </SidebarSubMenuItem>
            </SidebarSubMenu>
            <SidebarMenuItem to="/with-icon">
              <CalculatorIcon />
              With icon
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarLogo />
      </SidebarFooter>
    </Sidebar>
  )
}

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from '../../controls/Button/Button.tsx'
import { DebugTheme } from '../../theming/DebugTheme.tsx'
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetDrawer,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './index.ts'

const meta = { component: Sheet } satisfies Meta<typeof Sheet>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open</Button>
      </SheetTrigger>
      <SheetDrawer>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Edit profile</SheetTitle>
            <SheetDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </SheetDescription>
          </SheetHeader>
          <SheetBody>Profile information goes here.</SheetBody>
          <SheetFooter>
            <SheetClose asChild>
              <Button type="submit">Save changes</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </SheetDrawer>
    </Sheet>
  ),
}

export const Left: Story = {
  render: () => (
    <Sheet side="left">
      <SheetTrigger asChild>
        <Button variant="outline">Open Left</Button>
      </SheetTrigger>
      <SheetDrawer>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Left Side Sheet</SheetTitle>
            <SheetDescription>
              This sheet opens from the left side.
            </SheetDescription>
          </SheetHeader>
          <SheetBody>Profile information goes here.</SheetBody>
        </SheetContent>
      </SheetDrawer>
    </Sheet>
  ),
}

export const Top: Story = {
  render: () => (
    <Sheet side="top">
      <SheetTrigger asChild>
        <Button variant="outline">Open Top</Button>
      </SheetTrigger>
      <SheetDrawer>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Top Sheet</SheetTitle>
            <SheetDescription>This sheet opens from the top.</SheetDescription>
          </SheetHeader>
          <SheetBody>Profile information goes here.</SheetBody>
        </SheetContent>
      </SheetDrawer>
    </Sheet>
  ),
}

export const Bottom: Story = {
  render: () => (
    <Sheet side="bottom">
      <SheetTrigger asChild>
        <Button variant="outline">Open Bottom</Button>
      </SheetTrigger>
      <SheetDrawer>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Bottom Sheet</SheetTitle>
            <SheetDescription>
              This sheet opens from the bottom.
            </SheetDescription>
          </SheetHeader>
          <SheetBody>Profile information goes here.</SheetBody>
        </SheetContent>
      </SheetDrawer>
    </Sheet>
  ),
}

export const Debug: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open</Button>
      </SheetTrigger>
      <SheetDrawer>
        <DebugTheme asChild>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Edit profile</SheetTitle>
              <SheetDescription>
                Make changes to your profile here. Click save when you&apos;re
                done.
              </SheetDescription>
            </SheetHeader>
            <SheetBody>Profile information goes here.</SheetBody>
            <SheetFooter>
              <SheetClose asChild>
                <Button type="submit">Save changes</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </DebugTheme>
      </SheetDrawer>
    </Sheet>
  ),
}

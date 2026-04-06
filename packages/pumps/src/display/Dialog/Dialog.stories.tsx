import type { StoryContext } from '@storybook/react'

import { Button } from '../../controls/Button/Button.tsx'
import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './Dialog.tsx'

export default { title: 'Display/Dialog', component: Dialog }

export function BasicDialog(args: unknown, storyContext: StoryContext) {
  return (
    <StorybookExample storyContext={storyContext}>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="solid">Open Dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Dialog Title</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <DialogDescription>This is a dialog description.</DialogDescription>
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Close</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </StorybookExample>
  )
}

import type { StoryContext } from '@storybook/react'

import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './index.ts'

export default { title: 'Navigation/Collapsible', component: Collapsible }

export function BasicCollapsible(_: unknown, storyContext: StoryContext) {
  return (
    <StorybookExample storyContext={storyContext}>
      <Collapsible>
        <CollapsibleTrigger>
          Toggle content with a very long title that goes on and on
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div>Collapsible content goes here.</div>
        </CollapsibleContent>
      </Collapsible>
    </StorybookExample>
  )
}

import type { StoryContext } from '@storybook/react'
import { useState } from 'react'

import { Button, ButtonGroup } from '@msaspence/pumps'
import { StorybookExample } from '@msaspence/pumps/storybook'
import { css } from '@msaspence/styled-system/css'

import { ConversationLoading } from './ConversationLoading.tsx'

export default {
  title: 'State/Loading Ellipsis',
  component: ConversationLoading,
}

export function Default(_: unknown, storyContext: StoryContext) {
  return (
    <StorybookExample storyContext={storyContext}>
      <ConversationLoading />
    </StorybookExample>
  )
}

export function WithText(_: unknown, storyContext: StoryContext) {
  return (
    <StorybookExample storyContext={storyContext}>
      <ConversationLoading>Loading conversation...</ConversationLoading>
    </StorybookExample>
  )
}

export function InSync(_: unknown, storyContext: StoryContext) {
  const [count, setCount] = useState<number[]>([1])
  return (
    <StorybookExample
      notes="Click buttons to add, remove, or swap loading components. Each loading component ensures its animation is in sync with the others. Regardless of when it is mounted."
      storyContext={storyContext}
    >
      <div
        className={css({ display: 'flex', flexDirection: 'column', gap: 4 })}
      >
        <ButtonGroup>
          <Button onClick={() => setCount((count) => [...count, 1])}>
            Add One
          </Button>
          <Button onClick={() => setCount((count) => count.map((i) => i + 1))}>
            Swap Out
          </Button>
          <Button
            disabled={count.length === 0}
            onClick={() => setCount((count) => count.slice(0, -1))}
          >
            Remove One
          </Button>
        </ButtonGroup>
        {count.map((key, index) => (
          <ConversationLoading key={`${index}-${key}`} />
        ))}
      </div>
    </StorybookExample>
  )
}

import { Suspense } from 'react'

import { MessagesList } from './MessagesList.tsx'
import { MessagesShell } from './MessagesShell.tsx'
import { MessagesSpinner } from './MessagesSpinner.tsx'

export function MessagesPage() {
  return (
    <MessagesShell
      description="Browse the starter message list loaded through oRPC."
      title="Messages"
    >
      <Suspense fallback={<MessagesSpinner />}>
        <MessagesList />
      </Suspense>
    </MessagesShell>
  )
}

import { Suspense } from 'react'

import { MessageDetails } from './MessageDetails.tsx'
import { MessagesShell } from './MessagesShell.tsx'
import { MessagesSpinner } from './MessagesSpinner.tsx'

export function MessageDetailsPage() {
  return (
    <MessagesShell
      description="View a single message loaded through the oRPC detail endpoint."
      title="Message details"
    >
      <Suspense fallback={<MessagesSpinner />}>
        <MessageDetails />
      </Suspense>
    </MessagesShell>
  )
}

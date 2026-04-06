import { useSuspenseQuery } from '@tanstack/react-query'

import { client } from '@msaspence/api/client'
import { CardContent, Empty, Link, Typography } from '@msaspence/pumps'

export function MessagesList() {
  const { data } = useSuspenseQuery(client.messages.list.queryOptions())

  if (data.length === 0) {
    return (
      <CardContent>
        <Empty>No messages yet.</Empty>
      </CardContent>
    )
  }

  return (
    <>
      {data.map((entry) => (
        <CardContent key={entry.message} separated>
          <Link to={`/messages/${entry.id}`}>
            <Typography neutralMargin variant="body">
              {entry.message}
            </Typography>
          </Link>
        </CardContent>
      ))}
    </>
  )
}

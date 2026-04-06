import { useSuspenseQuery } from '@tanstack/react-query'
import { useParams } from 'react-router'

import { client } from '@msaspence/api/client'
import { CardContent, Link, NotFoundScreen, Typography } from '@msaspence/pumps'
import { css } from '@msaspence/styled-system/css'

export function MessageDetails() {
  const { id } = useParams()

  if (!id) {
    return (
      <CardContent>
        <NotFoundScreen
          description="The requested message route is missing an id."
          navigateToPath="/messages"
          navigateToText="Back to messages"
          title="Message not found"
        />
      </CardContent>
    )
  }

  const { data } = useSuspenseQuery(
    client.messages.getById.queryOptions({ input: { id } }),
  )

  if (!data) {
    return (
      <CardContent>
        <NotFoundScreen
          description="We couldn't find a message with that id."
          navigateToPath="/messages"
          navigateToText="Back to messages"
          title="Message not found"
        />
      </CardContent>
    )
  }

  return (
    <>
      <CardContent separated>
        <Typography neutralMargin variant="body">
          {data.message}
        </Typography>
      </CardContent>
      <CardContent>
        <Link
          className={css({
            color: 'muted-foreground',
          })}
          to="/messages"
        >
          Back to all messages
        </Link>
      </CardContent>
    </>
  )
}

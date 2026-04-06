import { DateTime } from 'luxon'
import { useSuspenseQuery } from '@tanstack/react-query'

import { client } from '@msaspence/api/client'
import {
  Button,
  CardContent,
  Empty,
  Link,
  TableList,
  TableListBody,
  TableListHeader,
  TableListRow,
  Typography,
} from '@msaspence/pumps'

function formatPublishedAt(value: Date | null) {
  if (!value) return 'Draft'

  return DateTime.fromJSDate(value).toLocaleString(DateTime.DATETIME_MED)
}

export function SurveysList() {
  const { data } = useSuspenseQuery(client.surveys.list.queryOptions())

  return (
    <>
      <CardContent
        className={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 3,
        }}
        separated
      >
        <Typography neutralMargin variant="body">
          Manage survey drafts, reorder questions, and publish when ready.
        </Typography>
        <Button to="/surveys/new">Create Survey</Button>
      </CardContent>

      {data.length === 0 ? (
        <CardContent>
          <Empty>No surveys yet.</Empty>
        </CardContent>
      ) : (
        <CardContent>
          <TableList>
            <TableListHeader>All surveys</TableListHeader>
            <TableListBody>
              {data.map((survey) => (
                <TableListRow key={survey.id}>
                  <div>
                    <Link to={`/surveys/${survey.id}`}>
                      <Typography as="div" block neutralMargin variant="entityHeading">
                        {survey.name}
                      </Typography>
                    </Link>
                    <Typography
                      as="div"
                      block
                      className={{ color: 'muted-foreground' }}
                      neutralMargin
                      variant="body"
                    >
                      {formatPublishedAt(survey.publishedAt)}
                    </Typography>
                  </div>
                  <Button size="sm" to={`/surveys/${survey.id}`} variant="outline">
                    Open
                  </Button>
                </TableListRow>
              ))}
            </TableListBody>
          </TableList>
        </CardContent>
      )}
    </>
  )
}

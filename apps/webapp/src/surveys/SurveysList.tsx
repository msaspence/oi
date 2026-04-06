import { DateTime } from 'luxon'
import { useQueries, useSuspenseQuery } from '@tanstack/react-query'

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
import { css } from '@msaspence/styled-system/css'

const defaultResponseEmail = 'msaspence@gmail.com'

function formatPublishedAt(value: Date | null) {
  if (!value) return 'Draft'

  return DateTime.fromJSDate(value).toLocaleString(DateTime.DATETIME_MED)
}

export function SurveysList() {
  const { data } = useSuspenseQuery(client.surveys.list.queryOptions())
  const responseLinks = useQueries({
    queries: data.map((survey) =>
      client.surveyResponses.link.queryOptions({
        input: {
          email: defaultResponseEmail,
          surveyId: survey.id,
        },
      }),
    ),
  })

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
                  <div
                    className={css({
                      display: 'flex',
                      gap: 2,
                      flexWrap: 'wrap',
                    })}
                  >
                    <Button size="sm" to={`/surveys/${survey.id}`} variant="outline">
                      Open
                    </Button>
                    {survey.publishedAt ? (
                      <Button
                        size="sm"
                        to={responseLinks[data.findIndex((entry) => entry.id === survey.id)]?.data?.path}
                        variant="outline"
                      >
                        Preview
                      </Button>
                    ) : null}
                  </div>
                </TableListRow>
              ))}
            </TableListBody>
          </TableList>
        </CardContent>
      )}
    </>
  )
}

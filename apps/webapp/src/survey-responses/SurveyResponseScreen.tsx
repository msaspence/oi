import { useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { useParams } from 'react-router'

import { client } from '@msaspence/api/client'
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  CardContent,
  FormActions,
  FormField,
  NotFoundScreen,
  Typography,
  toast,
} from '@msaspence/pumps'
import { css } from '@msaspence/styled-system/css'

import { surveyResponseForm } from './form.ts'
import { toSurveyResponseFormValues } from './types.ts'

export function SurveyResponseScreen() {
  const { hash } = useParams()

  if (!hash) {
    return (
      <CardContent>
        <NotFoundScreen
          description="The survey response link is incomplete."
          title="Survey not found"
        />
      </CardContent>
    )
  }

  const { data } = useSuspenseQuery(
    client.surveyResponses.get.queryOptions({ input: { token: hash } }),
  )

  if (!data) {
    return (
      <CardContent>
        <NotFoundScreen
          description="This survey response link is invalid or no longer available."
          title="Survey not found"
        />
      </CardContent>
    )
  }

  return <SurveyResponseForm hash={hash} survey={data} />
}

function SurveyResponseForm({
  hash,
  survey,
}: {
  hash: string
  survey: NonNullable<
    Awaited<ReturnType<typeof client.surveyResponses.get.call>>
  >
}) {
  const queryClient = useQueryClient()
  const [submitted, setSubmitted] = useState(false)

  const submitMutation = useMutation(
    client.surveyResponses.submit.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: client.surveyResponses.get.key({ input: { token: hash } }),
        })
        setSubmitted(true)
        toast.success('Survey submitted')
      },
    }),
  )

  if (submitted) {
    return (
      <CardContent>
        <NotFoundScreen
          description="Your responses have been recorded."
          title="Survey Submitted"
        />
      </CardContent>
    )
  }

  return (
    <surveyResponseForm.FormProvider
      defaultValues={toSurveyResponseFormValues(hash, survey)}
      key={hash}
      onSubmit={({ data }) => {
        submitMutation.mutate(data)
      }}
    >
      <CardContent separated>
        <Typography as="h2" neutralMargin variant="entityHeading">
          {survey.survey.name}
        </Typography>
        <Typography
          className={{ color: 'muted-foreground' }}
          neutralMargin
          variant="body"
        >
          Please answer each question before submitting.
        </Typography>
      </CardContent>

      {submitMutation.error ? (
        <CardContent separated>
          <Alert>
            <AlertTitle>Unable to submit survey</AlertTitle>
            <AlertDescription>{submitMutation.error.message}</AlertDescription>
          </Alert>
        </CardContent>
      ) : null}

      <CardContent separated>
        <div
          className={css({
            display: 'flex',
            flexDirection: 'column',
            gap: 5,
          })}
        >
          {survey.questions.map((question, index) => (
            <FormField
              key={question.id}
              className={{ maxWidth: '300px' }}
              label={question.title}
              name={`answers.${index}.value`}
              options={question.options.map((option) => ({
                label: option,
                value: option,
              }))}
              placeholder={
                question.type === 'select' ? 'Choose an option' : 'Your answer'
              }
              type={question.type === 'select' ? 'select' : 'text'}
            />
          ))}
        </div>

        <FormActions>
          <Button isLoading={submitMutation.isPending} type="submit">
            Submit Survey
          </Button>
        </FormActions>
      </CardContent>
    </surveyResponseForm.FormProvider>
  )
}

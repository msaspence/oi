import { GripVerticalIcon, PlusIcon, Trash2Icon } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useFieldArray } from 'react-hook-form'
import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router'

import { client } from '@msaspence/api/client'
import type { SurveyQuestionInput } from '@msaspence/api/surveys/schema'
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  CardContent,
  FormActions,
  FormField,
  Typography,
  toast,
} from '@msaspence/pumps'
import { css } from '@msaspence/styled-system/css'

import { surveyForm, type surveyFormSchema } from './form.ts'
import { SurveyShell } from './SurveyShell.tsx'
import { toSurveyEditorValues } from './types.ts'

const QUESTION_TYPE_OPTIONS = [
  { label: 'Text', value: 'text' },
  { label: 'Select', value: 'select' },
] satisfies Array<{ label: string; value: SurveyQuestionInput['type'] }>

const EMPTY_QUESTION: SurveyQuestionInput = {
  title: '',
  type: 'text',
  options: [],
  ordinal: 0,
}

type SurveyFormValues = typeof surveyFormSchema._type
type SurveyQuestionFormValue = SurveyFormValues['questions'][number]

const fieldWidthStyle = {
  maxWidth: '300px',
}
const defaultResponseEmail = 'msaspence@gmail.com'

export function SurveyEditor() {
  const { id } = useParams()
  const isNewSurvey = id === 'new'
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null)

  const surveyResult = useQuery({
    ...client.surveys.get.queryOptions({
      input: { id: id ?? '00000000-0000-0000-0000-000000000000' },
    }),
    enabled: !isNewSurvey && Boolean(id),
  })
  const survey = isNewSurvey ? null : (surveyResult.data ?? null)
  const isPublished = Boolean(survey?.publishedAt)
  const responseLinkResult = useQuery({
    ...client.surveyResponses.link.queryOptions({
      input: {
        email: defaultResponseEmail,
        surveyId: survey?.id ?? '00000000-0000-0000-0000-000000000000',
      },
    }),
    enabled: Boolean(survey?.id),
  })

  return (
    <SurveyShell
      description={
        isPublished
          ? 'Published surveys lock their question set, but you can still rename the survey.'
          : 'Build survey drafts with ordered questions and publish when the structure is ready.'
      }
      title={isNewSurvey ? 'Create Survey' : survey?.name ?? 'Survey'}
    >
      <SurveyEditorInner
        draggingIndex={draggingIndex}
        isNewSurvey={isNewSurvey}
        isPublished={isPublished}
        onDragStateChange={setDraggingIndex}
        onNavigate={navigate}
        queryClient={queryClient}
        responsePath={responseLinkResult.data?.path}
        surveyId={survey?.id}
        surveyName={survey?.name}
        surveyPublishedAt={survey?.publishedAt ?? null}
        values={toSurveyEditorValues(survey)}
      />
    </SurveyShell>
  )
}

function SurveyEditorInner({
  draggingIndex,
  isNewSurvey,
  isPublished,
  onDragStateChange,
  onNavigate,
  queryClient,
  responsePath,
  surveyId,
  surveyName,
  surveyPublishedAt,
  values,
}: {
  draggingIndex: number | null
  isNewSurvey: boolean
  isPublished: boolean
  onDragStateChange: (value: number | null) => void
  onNavigate: ReturnType<typeof useNavigate>
  queryClient: ReturnType<typeof useQueryClient>
  responsePath?: string
  surveyId?: string
  surveyName?: string
  surveyPublishedAt: Date | null
  values: ReturnType<typeof toSurveyEditorValues>
}) {
  const createMutation = useMutation(
    client.surveys.create.mutationOptions({
      onSuccess: async (createdSurvey) => {
        await Promise.all([
          queryClient.invalidateQueries({ queryKey: client.surveys.list.key() }),
          queryClient.invalidateQueries({
            queryKey: client.surveys.get.key({ input: { id: createdSurvey.id } }),
          }),
        ])
        toast.success('Survey created')
        onNavigate(`/surveys/${createdSurvey.id}`)
      },
    }),
  )

  const updateMutation = useMutation(
    client.surveys.update.mutationOptions({
      onSuccess: async (updatedSurvey) => {
        await Promise.all([
          queryClient.invalidateQueries({ queryKey: client.surveys.list.key() }),
          queryClient.invalidateQueries({
            queryKey: client.surveys.get.key({ input: { id: updatedSurvey.id } }),
          }),
        ])
        toast.success('Survey saved')
      },
    }),
  )

  const publishMutation = useMutation(
    client.surveys.publish.mutationOptions({
      onSuccess: async (publishedSurvey) => {
        await Promise.all([
          queryClient.invalidateQueries({ queryKey: client.surveys.list.key() }),
          queryClient.invalidateQueries({
            queryKey: client.surveys.get.key({ input: { id: publishedSurvey.id } }),
          }),
        ])
        toast.success('Survey published')
      },
    }),
  )

  const isSaving =
    createMutation.isPending || updateMutation.isPending || publishMutation.isPending

  return (
    <surveyForm.FormProvider
      defaultValues={values}
      key={surveyId ?? 'new'}
      onSubmit={({ data }) => {
        const payload = {
          name: data.name,
          questions: data.questions.map((question, index) => ({
            title: question.title,
            type: question.type,
            ordinal: index,
            options:
              question.type === 'select'
                ? question.options.map((option) => option.label)
                : [],
          })),
        }

        if (isNewSurvey) {
          createMutation.mutate(payload)
          return
        }

        updateMutation.mutate({
          id: surveyId!,
          ...payload,
        })
      }}
    >
      <SurveyFormBody
        draggingIndex={draggingIndex}
        isPublished={isPublished}
        isSaving={isSaving}
        onDragStateChange={onDragStateChange}
        onPublish={() => {
          if (!surveyId) return
          publishMutation.mutate({ id: surveyId })
        }}
        onSaveError={[
          createMutation.error,
          updateMutation.error,
          publishMutation.error,
        ]
          .filter(Boolean)
          .map((error) => error?.message)
          .join('\n')}
        responsePath={responsePath}
        surveyId={surveyId}
        showPublishButton={!isNewSurvey && !surveyPublishedAt}
        surveyName={surveyName}
      />
    </surveyForm.FormProvider>
  )
}

function SurveyFormBody({
  draggingIndex,
  isPublished,
  isSaving,
  onDragStateChange,
  onPublish,
  onSaveError,
  responsePath,
  surveyId,
  showPublishButton,
  surveyName,
}: {
  draggingIndex: number | null
  isPublished: boolean
  isSaving: boolean
  onDragStateChange: (value: number | null) => void
  onPublish: () => void
  onSaveError: string
  responsePath?: string
  surveyId?: string
  showPublishButton: boolean
  surveyName?: string
}) {
  const form = surveyForm.useFormContext()
  const questionsArray = useFieldArray({
    control: form.control,
    name: 'questions',
  })

  const questionValues = form.watch('questions')

  useEffect(() => {
    questionValues.forEach((question: SurveyQuestionFormValue, index: number) => {
      if (question.ordinal !== index) {
        form.setValue(`questions.${index}.ordinal`, index, {
          shouldDirty: true,
          shouldValidate: false,
        })
      }
    })
  }, [form, questionValues])

  const questionDisplay = useMemo(
    () =>
      questionValues.map((question: SurveyQuestionFormValue, index: number) => ({
        ...question,
        index,
      })),
    [questionValues],
  )

  return (
    <>
      <CardContent separated>
        <div
          className={css({
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 3,
            flexWrap: 'wrap',
          })}
        >
          <Button to="/surveys" variant="outline">
            Back to surveys
          </Button>

          <div
            className={css({
              display: 'flex',
              gap: 2,
              flexWrap: 'wrap',
            })}
          >
            {isPublished && responsePath ? (
              <Button to={responsePath} type="button" variant="outline">
                Preview
              </Button>
            ) : null}
            {showPublishButton ? (
              <Button isLoading={isSaving} onClick={onPublish} type="button">
                Publish
              </Button>
            ) : null}
          </div>
        </div>
      </CardContent>

      <CardContent separated>
        <FormField
          className={fieldWidthStyle}
          label="Survey title"
          name="name"
          placeholder="Quarterly feedback"
        />
      </CardContent>

      {isPublished ? (
        <CardContent separated>
          <Alert>
            <AlertTitle>Published survey</AlertTitle>
            <AlertDescription>
              Questions are now read-only. You can still rename {surveyName ?? 'this survey'}.
            </AlertDescription>
          </Alert>
          {surveyId ? <PublishedSurveyLinks surveyId={surveyId} /> : null}
        </CardContent>
      ) : null}

      {onSaveError ? (
        <CardContent separated>
          <Alert>
            <AlertTitle>Unable to save survey</AlertTitle>
            <AlertDescription>{onSaveError}</AlertDescription>
          </Alert>
        </CardContent>
      ) : null}

      <CardContent separated>
        <div
          className={css({
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 3,
            marginBottom: 5,
          })}
        >
          <Typography as="h2" neutralMargin variant="entityHeading">
            Questions
          </Typography>
          {!isPublished ? (
            <Button
              icon={<PlusIcon />}
              onClick={() => questionsArray.append({ ...EMPTY_QUESTION, ordinal: questionValues.length })}
              type="button"
              variant="outline"
            >
              Add Question
            </Button>
          ) : null}
        </div>

        {questionDisplay.length === 0 ? (
          <Typography
            className={{ color: 'muted-foreground' }}
            neutralMargin
            variant="body"
          >
            No questions yet.
          </Typography>
        ) : (
          <div
            className={css({
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            })}
          >
            {questionDisplay.map((question: SurveyQuestionFormValue & { index: number }) => (
              <QuestionEditor
                draggingIndex={draggingIndex}
                isPublished={isPublished}
                key={questionsArray.fields[question.index]?.id ?? question.index}
                onDragStateChange={onDragStateChange}
                onRemove={() => questionsArray.remove(question.index)}
                onReorder={(from, to) => questionsArray.move(from, to)}
                question={question}
              />
            ))}
          </div>
        )}

        <FormActions>
          <Button isLoading={isSaving} type="submit">
            Save Survey
          </Button>
        </FormActions>
      </CardContent>
    </>
  )
}

function PublishedSurveyLinks({ surveyId }: { surveyId: string }) {
  const [emailsText, setEmailsText] = useState('')
  const [generatedLinks, setGeneratedLinks] = useState<
    Array<{ email: string; path: string }>
  >([])

  const generateLinksMutation = useMutation({
    mutationFn: async (emails: string[]) =>
      Promise.all(
        emails.map(async (email) => {
          const link = await client.surveyResponses.link.call({
            email,
            surveyId,
          })

          return { email, path: link.path }
        }),
      ),
    onSuccess: (links) => {
      setGeneratedLinks(links)
      toast.success('Preview links generated')
    },
    onError: (error: Error) => {
      toast.error(error.message)
    },
  })

  const emails = emailsText
    .split(/\r?\n/)
    .map((email) => email.trim())
    .filter(Boolean)

  return (
    <div
      className={css({
        marginTop: 4,
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
      })}
    >
      <Typography as="h3" neutralMargin variant="entityHeading">
        Response Links
      </Typography>

      {generatedLinks.length === 0 ? (
        <>
          <FormField
            className={{ maxWidth: '480px' }}
            label="Emails"
            name="published-survey-emails"
            onChange={(value) => setEmailsText(String(value))}
            placeholder="one email per line"
            type="textarea"
            value={emailsText}
          />
          <div>
            <Button
              disabled={emails.length === 0}
              isLoading={generateLinksMutation.isPending}
              onClick={() => generateLinksMutation.mutate(emails)}
              type="button"
            >
              Generate Links
            </Button>
          </div>
        </>
      ) : (
        <div
          className={css({
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            maxWidth: '720px',
          })}
        >
          {generatedLinks.map((link) => (
            <div
              className={css({
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 220px) minmax(0, 1fr) auto',
                gap: 2,
                alignItems: 'center',
                borderWidth: '1px',
                borderColor: 'border',
                borderRadius: 'md',
                padding: 2,
              })}
              key={link.email}
            >
              <Typography neutralMargin variant="body">
                {link.email}
              </Typography>
              <a
                className={css({
                  color: 'primary',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  textDecoration: 'underline',
                })}
                href={link.path}
              >
                {link.path}
              </a>
              <Button
                onClick={async () => {
                  const absoluteLink = new URL(
                    link.path,
                    window.location.origin,
                  ).toString()

                  await navigator.clipboard.writeText(absoluteLink)
                  toast.success(`Copied link for ${link.email}`)
                }}
                size="sm"
                type="button"
                variant="outline"
              >
                Copy
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function QuestionEditor({
  draggingIndex,
  isPublished,
  onDragStateChange,
  onRemove,
  onReorder,
  question,
}: {
  draggingIndex: number | null
  isPublished: boolean
  onDragStateChange: (value: number | null) => void
  onRemove: () => void
  onReorder: (from: number, to: number) => void
  question: SurveyQuestionFormValue & { index: number }
}) {
  const form = surveyForm.useFormContext()
  const questionType = form.watch(`questions.${question.index}.type`)
  const questionTitle = form.watch(`questions.${question.index}.title`)
  const isSelect = questionType === 'select'

  const optionsArray = useFieldArray({
    control: form.control,
    name: `questions.${question.index}.options`,
  })

  const optionValues = form.watch(`questions.${question.index}.options`) ?? []
  const [draggingOptionIndex, setDraggingOptionIndex] = useState<number | null>(null)

  return (
    <section
      className={css({
        borderWidth: '1px',
        borderColor: draggingIndex === question.index ? 'primary' : 'border',
        borderRadius: 'lg',
        padding: 4,
        background: 'bg.default',
      })}
      draggable={!isPublished}
      onDragEnd={() => onDragStateChange(null)}
      onDragOver={(event) => {
        if (isPublished) return
        event.preventDefault()
      }}
      onDragStart={() => {
        if (isPublished) return
        onDragStateChange(question.index)
      }}
      onDrop={() => {
        if (
          isPublished ||
          draggingIndex === null ||
          draggingIndex === question.index
        ) {
          return
        }

        onReorder(draggingIndex, question.index)
        onDragStateChange(null)
      }}
    >
      <input
        type="hidden"
        {...form.register(`questions.${question.index}.ordinal`, {
          valueAsNumber: true,
        })}
      />

      {isPublished ? (
        <div
          className={css({
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          })}
        >
          <Typography as="h3" neutralMargin variant="entityHeading">
            {questionTitle}
          </Typography>
          <Typography
            className={{ color: 'muted-foreground' }}
            neutralMargin
            variant="body"
          >
            Type: {questionType}
          </Typography>
          {isSelect ? (
            <div
              className={css({
                display: 'flex',
                flexDirection: 'column',
                gap: 1,
                marginTop: 1,
              })}
            >
              {optionValues.map(
                (option: { label: string }, optionIndex: number) => (
                  <Typography
                    key={`${question.index}-${optionIndex}-${option.label}`}
                    neutralMargin
                    variant="body"
                  >
                    • {option.label}
                  </Typography>
                ),
              )}
            </div>
          ) : null}
        </div>
      ) : (
        <>
          <div
            className={css({
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 3,
              marginBottom: 4,
            })}
          >
            <div
              className={css({
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                color: 'muted-foreground',
              })}
            >
              <GripVerticalIcon size={18} />
              <Typography neutralMargin variant="body">
                Question {question.index + 1}
              </Typography>
            </div>
            <Button
              aria-label={`Remove question ${question.index + 1}`}
              icon={<Trash2Icon />}
              onClick={onRemove}
              size="sm"
              type="button"
              variant="ghost"
            />
          </div>

          <div
            className={css({
              display: 'grid',
              gap: 4,
            })}
          >
            <FormField
              className={fieldWidthStyle}
              label="Question title"
              name={`questions.${question.index}.title`}
              placeholder="What should we ask?"
            />
            <FormField
              className={fieldWidthStyle}
              label="Question type"
              name={`questions.${question.index}.type`}
              options={QUESTION_TYPE_OPTIONS}
              type="select"
              onChange={(value) => {
                const nextType = value === 'select' ? 'select' : 'text'
                form.setValue(`questions.${question.index}.type`, nextType, {
                  shouldDirty: true,
                  shouldValidate: true,
                })

                if (nextType !== 'select') {
                  form.setValue(`questions.${question.index}.options`, [], {
                    shouldDirty: true,
                    shouldValidate: true,
                  })
                }
              }}
            />

            {isSelect ? (
              <div
                className={css({
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 3,
                  maxWidth: '300px',
                })}
              >
                <div
                  className={css({
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 3,
                  })}
                >
                  <Typography as="h4" neutralMargin variant="body">
                    Options
                  </Typography>
                  <Button
                    icon={<PlusIcon />}
                    onClick={() => optionsArray.append({ label: '' })}
                    size="sm"
                    type="button"
                    variant="outline"
                  >
                    Add Option
                  </Button>
                </div>

                {optionValues.length === 0 ? (
                  <Typography
                    className={{ color: 'muted-foreground' }}
                    neutralMargin
                    variant="body"
                  >
                    No options yet.
                  </Typography>
                ) : (
                  <div
                    className={css({
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 2,
                    })}
                  >
                    {optionValues.map(
                      (option: { label: string }, optionIndex: number) => (
                      <div
                        className={css({
                          display: 'flex',
                          alignItems: 'end',
                          gap: 2,
                          borderWidth: '1px',
                          borderColor:
                            draggingOptionIndex === optionIndex
                              ? 'primary'
                              : 'border',
                          borderRadius: 'md',
                          padding: 2,
                        })}
                        draggable
                        key={optionsArray.fields[optionIndex]?.id ?? optionIndex}
                        onDragEnd={() => setDraggingOptionIndex(null)}
                        onDragOver={(event) => event.preventDefault()}
                        onDragStart={() => setDraggingOptionIndex(optionIndex)}
                        onDrop={() => {
                          if (
                            draggingOptionIndex === null ||
                            draggingOptionIndex === optionIndex
                          ) {
                            return
                          }

                          optionsArray.move(draggingOptionIndex, optionIndex)
                          setDraggingOptionIndex(null)
                        }}
                      >
                        <div
                          className={css({
                            display: 'flex',
                            alignItems: 'center',
                            color: 'muted-foreground',
                            paddingBottom: 2,
                          })}
                        >
                          <GripVerticalIcon size={16} />
                        </div>
                        <FormField
                          className={{ flex: 1 }}
                          label={`Option ${optionIndex + 1}`}
                          name={`questions.${question.index}.options.${optionIndex}.label`}
                          placeholder="Option label"
                        />
                        <Button
                          aria-label={`Remove option ${optionIndex + 1}`}
                          icon={<Trash2Icon />}
                          onClick={() => optionsArray.remove(optionIndex)}
                          size="sm"
                          type="button"
                          variant="ghost"
                        />
                      </div>
                      ),
                    )}
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </>
      )}
    </section>
  )
}

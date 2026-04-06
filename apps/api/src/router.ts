import { os } from '@orpc/server'
import { randomUUID } from 'node:crypto'
import z from 'zod'

import { getDb } from '@msaspence/db'
import type { DB } from '@msaspence/db'

import {
  surveyIdSchema,
  surveySchema,
  surveySummarySchema,
  surveyUpsertSchema,
} from './surveys/schema.ts'
import {
  submitSurveyResultSchema,
  submitSurveySchema,
  surveyResponseLinkInputSchema,
  surveyResponseLinkSchema,
  surveyResponseLoadSchema,
  surveyResponseTokenSchema,
} from './surveys/responseSchema.ts'
import {
  createSurveyResponseToken,
  parseSurveyResponseToken,
} from './surveys/responseToken.ts'

export const listSurveys = os
  .output(z.array(surveySummarySchema))
  .handler(async () => {
    return getDb()
      .selectFrom('surveys')
      .select(['id', 'name', 'publishedAt'])
      .orderBy('createdAt desc')
      .execute()
  })

export const getSurvey = os
  .input(surveyIdSchema)
  .output(surveySchema.nullable())
  .handler(async ({ input }) => {
    const survey = await getDb()
      .selectFrom('surveys')
      .select(['id', 'name', 'publishedAt'])
      .where('id', '=', input.id)
      .executeTakeFirst()

    if (!survey) return null

    const questions = await getDb()
      .selectFrom('questions')
      .select(['id', 'title', 'type', 'options', 'ordinal'])
      .where('surveyId', '=', input.id)
      .orderBy('ordinal')
      .orderBy('createdAt')
      .execute()

    return {
      ...survey,
      questions: questions.map((question) => ({
        id: question.id,
        title: question.title,
        type: question.type,
        options: normalizeQuestionOptions(question.options),
        ordinal: question.ordinal,
      })),
    }
  })

export const createSurvey = os
  .input(surveyUpsertSchema.omit({ id: true }))
  .output(surveySchema)
  .handler(async ({ input }) => {
    const surveyId = randomUUID()

    await getDb().transaction().execute(async (trx) => {
      await trx
        .insertInto('surveys')
        .values({
          id: surveyId,
          name: input.name,
        })
        .execute()

      if (input.questions.length > 0) {
        await trx
          .insertInto('questions')
          .values(
            input.questions.map((question) => ({
              id: randomUUID(),
              surveyId,
              title: question.title,
              type: question.type,
              options: serializeQuestionOptions(
                question.type === 'select' ? question.options : [],
              ),
              ordinal: question.ordinal,
            })),
          )
          .execute()
      }
    })

    return loadSurveyById(surveyId)
  })

export const updateSurvey = os
  .input(surveyUpsertSchema.extend({ id: z.string().uuid() }))
  .output(surveySchema)
  .handler(async ({ input }) => {
    const existingSurvey = await getDb()
      .selectFrom('surveys')
      .select(['id', 'publishedAt'])
      .where('id', '=', input.id)
      .executeTakeFirst()

    if (!existingSurvey) {
      throw new Error('Survey not found')
    }

    await getDb().transaction().execute(async (trx) => {
      await trx
        .updateTable('surveys')
        .set({ name: input.name })
        .where('id', '=', input.id)
        .execute()

      if (existingSurvey.publishedAt) {
        return
      }

      await trx.deleteFrom('questions').where('surveyId', '=', input.id).execute()

      if (input.questions.length > 0) {
        await trx
          .insertInto('questions')
          .values(
            input.questions.map((question) => ({
              id: randomUUID(),
              surveyId: input.id,
              title: question.title,
              type: question.type,
              options: serializeQuestionOptions(
                question.type === 'select' ? question.options : [],
              ),
              ordinal: question.ordinal,
            })),
          )
          .execute()
      }
    })

    return loadSurveyById(input.id)
  })

export const publishSurvey = os
  .input(surveyIdSchema)
  .output(surveySchema)
  .handler(async ({ input }) => {
    await getDb()
      .updateTable('surveys')
      .set({ publishedAt: new Date() })
      .where('id', '=', input.id)
      .execute()

    return loadSurveyById(input.id)
  })

export const getSurveyResponse = os
  .input(surveyResponseTokenSchema)
  .output(surveyResponseLoadSchema.nullable())
  .handler(async ({ input }) => {
    const token = parseSurveyResponseToken(input.token)

    if (!token) {
      return null
    }

    const survey = await getDb()
      .selectFrom('surveys')
      .select(['id', 'name', 'publishedAt'])
      .where('id', '=', token.surveyId)
      .executeTakeFirst()

    if (!survey?.publishedAt) {
      return null
    }

    const questions = await getDb()
      .selectFrom('questions')
      .select(['id', 'title', 'type', 'options', 'ordinal'])
      .where('surveyId', '=', survey.id)
      .orderBy('ordinal')
      .orderBy('createdAt')
      .execute()

    const existingAnswers = await getExistingAnswersForSurvey({
      email: token.email,
      surveyId: survey.id,
    })

    return {
      survey: { id: survey.id, name: survey.name },
      questions: questions.map((question) => ({
        id: question.id,
        title: question.title,
        type: question.type,
        options: normalizeQuestionOptions(question.options),
        ordinal: question.ordinal,
      })),
      answers: existingAnswers,
    }
  })

export const submitSurvey = os
  .input(submitSurveySchema)
  .output(submitSurveyResultSchema)
  .handler(async ({ input }) => {
    const token = parseSurveyResponseToken(input.token)

    if (!token) {
      throw new Error('Invalid survey response token')
    }

    const survey = await getDb()
      .selectFrom('surveys')
      .select(['id', 'publishedAt'])
      .where('id', '=', token.surveyId)
      .executeTakeFirst()

    if (!survey?.publishedAt) {
      throw new Error('Survey not available')
    }

    const questions = await getDb()
      .selectFrom('questions')
      .select(['id', 'type', 'options'])
      .where('surveyId', '=', survey.id)
      .execute()

    validateSubmittedAnswers({
      answers: input.answers,
      questions,
    })

    await getDb().transaction().execute(async (trx) => {
      await trx
        .insertInto('users')
        .values({ email: token.email })
        .onConflict((oc) => oc.column('email').doNothing())
        .execute()

      const user = await trx
        .selectFrom('users')
        .select(['id'])
        .where('email', '=', token.email)
        .executeTakeFirstOrThrow()

      const existingResponses = await trx
        .selectFrom('surveyResponses')
        .select(['id'])
        .where('userId', '=', user.id)
        .where('surveyId', '=', survey.id)
        .execute()

      if (existingResponses.length > 0) {
        await trx
          .deleteFrom('surveyResponses')
          .where(
            'id',
            'in',
            existingResponses.map((response) => response.id),
          )
          .execute()
      }

      const responseId = randomUUID()

      await trx
        .insertInto('surveyResponses')
        .values({
          id: responseId,
          surveyId: survey.id,
          userId: user.id,
        })
        .execute()

      await trx
        .insertInto('answers')
        .values(
          input.answers.map((answer) => ({
            id: randomUUID(),
            questionId: answer.questionId,
            surveyResponseId: responseId,
            value: answer.value,
          })),
        )
        .execute()
    })

    return { ok: true }
  })

export const getSurveyResponseLink = os
  .input(surveyResponseLinkInputSchema)
  .output(surveyResponseLinkSchema)
  .handler(async ({ input }) => {
    const hash = createSurveyResponseToken({
      email: input.email,
      surveyId: input.surveyId,
    })

    return {
      hash,
      path: `/survey-response/${hash}`,
    }
  })

export const router = {
  surveyResponses: {
    get: getSurveyResponse,
    link: getSurveyResponseLink,
    submit: submitSurvey,
  },
  surveys: {
    create: createSurvey,
    get: getSurvey,
    list: listSurveys,
    publish: publishSurvey,
    update: updateSurvey,
  },
}

export type Router = typeof router

async function loadSurveyById(id: string) {
  const survey = await getDb()
    .selectFrom('surveys')
    .select(['id', 'name', 'publishedAt'])
    .where('id', '=', id)
    .executeTakeFirst()

  if (!survey) {
    throw new Error('Survey not found')
  }

  const questions = await getDb()
    .selectFrom('questions')
    .select(['id', 'title', 'type', 'options', 'ordinal'])
    .where('surveyId', '=', id)
    .orderBy('ordinal')
    .orderBy('createdAt')
    .execute()

  return {
    ...survey,
    questions: questions.map((question) => ({
      id: question.id,
      title: question.title,
      type: question.type,
      options: normalizeQuestionOptions(question.options),
      ordinal: question.ordinal,
    })),
  }
}

function normalizeQuestionOptions(options: DB['questions']['options']): string[] {
  if (!Array.isArray(options)) return []

  return options.filter((option): option is string => typeof option === 'string')
}

function serializeQuestionOptions(
  options: string[],
): DB['questions']['options'] {
  return JSON.stringify(options) as DB['questions']['options']
}

async function getExistingAnswersForSurvey({
  email,
  surveyId,
}: {
  email: string
  surveyId: string
}) {
  const existingResponse = await getDb()
    .selectFrom('surveyResponses')
    .innerJoin('users', 'users.id', 'surveyResponses.userId')
    .select(['surveyResponses.id'])
    .where('users.email', '=', email)
    .where('surveyResponses.surveyId', '=', surveyId)
    .orderBy('surveyResponses.updatedAt desc')
    .executeTakeFirst()

  if (!existingResponse) {
    return []
  }

  return getDb()
    .selectFrom('answers')
    .select(['questionId', 'value'])
    .where('surveyResponseId', '=', existingResponse.id)
    .execute()
}

function validateSubmittedAnswers({
  answers,
  questions,
}: {
  answers: Array<{ questionId: string; value: string }>
  questions: Array<{
    id: string
    type: DB['questions']['type']
    options: DB['questions']['options']
  }>
}) {
  const questionMap = new Map(questions.map((question) => [question.id, question]))

  if (answers.length !== questions.length) {
    throw new Error('All questions must be answered')
  }

  const uniqueAnswerIds = new Set(answers.map((answer) => answer.questionId))

  if (uniqueAnswerIds.size !== answers.length) {
    throw new Error('Duplicate answers are not allowed')
  }

  for (const answer of answers) {
    const question = questionMap.get(answer.questionId)

    if (!question) {
      throw new Error('Answer does not match this survey')
    }

    if (question.type === 'select') {
      const options = normalizeQuestionOptions(question.options)

      if (!options.includes(answer.value)) {
        throw new Error('Answer is not a valid option')
      }
    }
  }
}

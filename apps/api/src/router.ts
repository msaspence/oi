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

export const router = {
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

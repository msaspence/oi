import z from 'zod'

import { surveyQuestionTypeSchema } from './schema.ts'

export const surveyResponseTokenSchema = z.object({
  token: z.string().min(1),
})

export const surveyAnswerInputSchema = z.object({
  questionId: z.string().uuid(),
  value: z.string().trim().min(1, 'Answer is required'),
})

export const surveyResponseQuestionSchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  type: surveyQuestionTypeSchema,
  options: z.array(z.string()),
  ordinal: z.number().int().nonnegative(),
})

export const surveyResponseLoadSchema = z.object({
  survey: z.object({
    id: z.string().uuid(),
    name: z.string(),
  }),
  questions: z.array(surveyResponseQuestionSchema),
  answers: z.array(surveyAnswerInputSchema),
})

export const surveyResponseLinkInputSchema = z.object({
  email: z.string().email(),
  surveyId: z.string().uuid(),
})

export const surveyResponseLinkSchema = z.object({
  hash: z.string(),
  path: z.string(),
})

export const submitSurveySchema = surveyResponseTokenSchema.extend({
  answers: z.array(surveyAnswerInputSchema),
})

export const submitSurveyResultSchema = z.object({
  ok: z.literal(true),
})

export type SurveyResponseLoad = z.infer<typeof surveyResponseLoadSchema>
export type SubmitSurveyInput = z.infer<typeof submitSurveySchema>

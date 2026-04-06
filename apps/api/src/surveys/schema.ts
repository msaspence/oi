import z from 'zod'

export const surveyQuestionTypeSchema = z.enum(['text', 'select'])

export const surveyQuestionSchema = z
  .object({
    title: z.string().trim().min(1, 'Question title is required'),
    type: surveyQuestionTypeSchema,
    options: z.array(z.string().trim().min(1)).default([]),
    ordinal: z.number().int().nonnegative(),
  })
  .superRefine((question, ctx) => {
    if (question.type === 'select' && question.options.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Select questions need at least one option',
        path: ['options'],
      })
    }

    if (question.type === 'text' && question.options.length > 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Text questions cannot have options',
        path: ['options'],
      })
    }
  })

export const surveySummarySchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  publishedAt: z.date().nullable(),
})

export const surveySchema = surveySummarySchema.extend({
  questions: z.array(
    z.object({
      id: z.string().uuid(),
      title: z.string(),
      type: surveyQuestionTypeSchema,
      options: z.array(z.string()),
      ordinal: z.number().int().nonnegative(),
    }),
  ),
})

export const surveyUpsertSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(1, 'Survey name is required'),
  questions: z.array(surveyQuestionSchema).default([]),
})

export const surveyIdSchema = z.object({
  id: z.string().uuid(),
})

export type Survey = z.infer<typeof surveySchema>
export type SurveyQuestionInput = z.infer<typeof surveyQuestionSchema>
export type SurveySummary = z.infer<typeof surveySummarySchema>
export type SurveyUpsertInput = z.infer<typeof surveyUpsertSchema>

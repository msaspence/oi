import { createFormContext } from '@msaspence/pumps'
import z from 'zod'

import { surveyQuestionTypeSchema } from '@msaspence/api/surveys/schema'

export const surveyOptionFormSchema = z.object({
  label: z.string().trim().min(1, 'Option label is required'),
})

export const surveyQuestionFormSchema = z
  .object({
    title: z.string().trim().min(1, 'Question title is required'),
    type: surveyQuestionTypeSchema,
    options: z.array(surveyOptionFormSchema).default([]),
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

export const surveyFormSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(1, 'Survey name is required'),
  questions: z.array(surveyQuestionFormSchema).default([]),
})

export const surveyForm = createFormContext({
  schema: surveyFormSchema,
  defaultValues: {
    name: '',
    questions: [],
  },
})

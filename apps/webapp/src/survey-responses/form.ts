import z from 'zod'

import { createFormContext } from '@msaspence/pumps'

export const surveyResponseFormSchema = z.object({
  token: z.string().min(1),
  answers: z.array(
    z.object({
      questionId: z.string().uuid(),
      value: z.string().trim().min(1, 'Answer is required'),
    }),
  ),
})

export const surveyResponseForm = createFormContext({
  schema: surveyResponseFormSchema,
  defaultValues: {
    token: '',
    answers: [],
  },
})

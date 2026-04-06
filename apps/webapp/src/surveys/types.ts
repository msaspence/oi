import type { Survey } from '@msaspence/api/surveys/schema'

import type { surveyFormSchema } from './form.ts'

export type SurveyEditorValues = typeof surveyFormSchema._type

export function toSurveyEditorValues(
  survey?: Survey | null,
): SurveyEditorValues {
  if (!survey) {
    return { name: '', questions: [] }
  }

  return {
    id: survey.id,
    name: survey.name,
    questions: survey.questions.map((question) => ({
      title: question.title,
      type: question.type,
      options: question.options.map((label) => ({ label })),
      ordinal: question.ordinal,
    })),
  }
}

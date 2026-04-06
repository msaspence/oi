export function toSurveyResponseFormValues(
  token: string,
  data: {
    survey: { id: string; name: string }
    questions: Array<{
      id: string
      title: string
      type: 'text' | 'select'
      options: string[]
      ordinal: number
    }>
    answers: Array<{ questionId: string; value: string }>
  },
) {
  return {
    token,
    answers: data.questions.map((question: { id: string }) => ({
      questionId: question.id,
      value:
        data.answers.find(
          (answer: { questionId: string; value: string }) =>
            answer.questionId === question.id,
        )?.value ?? '',
    })),
  }
}

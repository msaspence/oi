import { Suspense } from 'react'

import { CardContent, LoadingSpinner } from '@msaspence/pumps'

import { SurveyEditor } from './SurveyEditor.tsx'

export function SurveyEditorPage() {
  return (
    <Suspense
      fallback={
        <CardContent>
          <LoadingSpinner />
        </CardContent>
      }
    >
      <SurveyEditor />
    </Suspense>
  )
}

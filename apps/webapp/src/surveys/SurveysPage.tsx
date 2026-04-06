import { Suspense } from 'react'

import { CardContent, LoadingSpinner } from '@msaspence/pumps'

import { SurveyShell } from './SurveyShell.tsx'
import { SurveysList } from './SurveysList.tsx'

export function SurveysPage() {
  return (
    <SurveyShell
      description="Create, edit, and publish surveys through the shared oRPC API."
      title="Surveys"
    >
      <Suspense
        fallback={
          <CardContent>
            <LoadingSpinner />
          </CardContent>
        }
      >
        <SurveysList />
      </Suspense>
    </SurveyShell>
  )
}

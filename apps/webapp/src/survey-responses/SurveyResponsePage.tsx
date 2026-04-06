import { Suspense } from 'react'

import { CardContent, LoadingSpinner } from '@msaspence/pumps'

import { SurveyShell } from '../surveys/SurveyShell.tsx'
import { SurveyResponseScreen } from './SurveyResponseScreen.tsx'

export function SurveyResponsePage() {
  return (
    <SurveyShell
      description="Answer the survey and submit your responses."
      title="Survey Response"
    >
      <Suspense
        fallback={
          <CardContent>
            <LoadingSpinner />
          </CardContent>
        }
      >
        <SurveyResponseScreen />
      </Suspense>
    </SurveyShell>
  )
}

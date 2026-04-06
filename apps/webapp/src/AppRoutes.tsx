import { Navigate, Route, Routes } from 'react-router'

import { SurveyResponsePage } from './survey-responses/SurveyResponsePage.tsx'
import { SurveyEditorPage } from './surveys/SurveyEditorPage.tsx'
import { SurveysPage } from './surveys/SurveysPage.tsx'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Navigate replace to="/surveys" />} path="/" />
      <Route element={<SurveyResponsePage />} path="/survey-response/:hash" />
      <Route element={<SurveysPage />} path="/surveys" />
      <Route element={<SurveyEditorPage />} path="/surveys/:id" />
    </Routes>
  )
}

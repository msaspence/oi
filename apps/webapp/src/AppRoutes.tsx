import { Navigate, Route, Routes } from 'react-router'

import { SurveyEditorPage } from './surveys/SurveyEditorPage.tsx'
import { SurveysPage } from './surveys/SurveysPage.tsx'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Navigate replace to="/surveys" />} path="/" />
      <Route element={<SurveysPage />} path="/surveys" />
      <Route element={<SurveyEditorPage />} path="/surveys/:id" />
    </Routes>
  )
}

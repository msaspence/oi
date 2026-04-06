import { Navigate, Route, Routes } from 'react-router'

import { MessageDetailsPage } from './messages/MessageDetailsPage.tsx'
import { MessagesPage } from './messages/MessagesPage.tsx'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Navigate replace to="/messages" />} path="/" />
      <Route element={<MessagesPage />} path="/messages" />
      <Route element={<MessageDetailsPage />} path="/messages/:id" />
    </Routes>
  )
}

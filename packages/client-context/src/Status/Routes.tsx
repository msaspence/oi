import { Route, Routes } from 'react-router'

import { Status } from './Status.tsx'

export function StatusRoutes({ children }: { children: React.ReactNode }) {
  return (
    <Routes>
      <Route element={<Status />} path="/status" />
      <Route element={children} path="*" />
    </Routes>
  )
}

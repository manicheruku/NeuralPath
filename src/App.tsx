import { Route, Routes } from 'react-router'
import { Shell } from './components/layout/Shell'
import { Dashboard } from './pages/Dashboard'
import { LessonPage } from './pages/LessonPage'
import { SettingsPage } from './pages/SettingsPage'
import { NotFound } from './pages/NotFound'

export function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<Dashboard />} />
        <Route path="lesson/:lessonId" element={<LessonPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

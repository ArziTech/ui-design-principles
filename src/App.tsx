import { BrowserRouter, Route, Routes } from 'react-router'
import { ThemeProvider } from 'next-themes'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AppProvider } from '@/store/app'
import LandingPage from '@/pages/landing/LandingPage'
import NotFoundPage from '@/pages/NotFoundPage'
import { AppLayout } from '@/components/app/AppLayout'
import OverviewPage from '@/pages/app/OverviewPage'
import ProjectsPage from '@/pages/app/ProjectsPage'
import BoardPage from '@/pages/app/BoardPage'
import TasksPage from '@/pages/app/TasksPage'
import TeamPage from '@/pages/app/TeamPage'
import ReportsPage from '@/pages/app/ReportsPage'
import SettingsPage from '@/pages/app/SettingsPage'

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <TooltipProvider>
        <AppProvider>
          <BrowserRouter>
            <Routes>
              <Route index element={<LandingPage />} />
              <Route path="app" element={<AppLayout />}>
                <Route index element={<OverviewPage />} />
                <Route path="proyek" element={<ProjectsPage />} />
                <Route path="papan" element={<BoardPage />} />
                <Route path="tugas" element={<TasksPage />} />
                <Route path="tim" element={<TeamPage />} />
                <Route path="laporan" element={<ReportsPage />} />
                <Route path="pengaturan" element={<SettingsPage />} />
              </Route>
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </BrowserRouter>
          <Toaster position="bottom-right" />
        </AppProvider>
      </TooltipProvider>
    </ThemeProvider>
  )
}

import { HashRouter, Route, Routes } from 'react-router'
import { CrmProvider } from './store/crm'
import { Layout } from './components/layout/Layout'
import DashboardPage from './pages/DashboardPage'
import ContactsPage from './pages/ContactsPage'
import DealsPage from './pages/DealsPage'
import TasksPage from './pages/TasksPage'
import ReportsPage from './pages/ReportsPage'
import SettingsPage from './pages/SettingsPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <HashRouter>
      <CrmProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<DashboardPage />} />
            <Route path="kontak" element={<ContactsPage />} />
            <Route path="deals" element={<DealsPage />} />
            <Route path="tugas" element={<TasksPage />} />
            <Route path="laporan" element={<ReportsPage />} />
            <Route path="pengaturan" element={<SettingsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </CrmProvider>
    </HashRouter>
  )
}

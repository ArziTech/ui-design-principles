import { useCallback, useState } from 'react'
import { Outlet } from 'react-router'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from './AppSidebar'
import { CommandPalette } from './CommandPalette'
import { TaskDialog } from './TaskDialog'
import { Topbar } from './Topbar'

export function AppLayout() {
  const [palette, setPalette] = useState(false)
  const [taskOpen, setTaskOpen] = useState(false)
  const newTask = useCallback(() => setTaskOpen(true), [])
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="min-w-0">
        <Topbar onPalette={() => setPalette(true)} onNewTask={newTask} />
        <div className="relative">
          {/* grid cells match the content padding (16 / 24) so lines land on card edges */}
          <div aria-hidden className="pattern pattern-grid pattern-fade-top bottom-auto h-72 [--pat-size:16px] [--pat-x:16px] lg:[--pat-size:24px] lg:[--pat-x:24px]" />
          <main className="relative mx-auto grid max-w-7xl gap-6 p-4 lg:p-6"><Outlet /></main>
        </div>
      </SidebarInset>
      <CommandPalette open={palette} onOpenChange={setPalette} onNewTask={newTask} />
      <TaskDialog open={taskOpen} onOpenChange={setTaskOpen} />
    </SidebarProvider>
  )
}

import { BarChart3, FolderKanban, KanbanSquare, LayoutDashboard, ListChecks, Settings, Users, type LucideIcon } from 'lucide-react'

export interface NavItem { label: string; to: string; icon: LucideIcon; end?: boolean; keys?: string }
export const mainNav: NavItem[] = [
  { label: 'Ringkasan', to: '/app', icon: LayoutDashboard, end: true, keys: 'g r' },
  { label: 'Proyek', to: '/app/proyek', icon: FolderKanban, keys: 'g p' },
  { label: 'Papan', to: '/app/papan', icon: KanbanSquare, keys: 'g b' },
  { label: 'Tugas', to: '/app/tugas', icon: ListChecks, keys: 'g t' },
]
export const teamNav: NavItem[] = [
  { label: 'Tim', to: '/app/tim', icon: Users, keys: 'g i' },
  { label: 'Laporan', to: '/app/laporan', icon: BarChart3, keys: 'g l' },
  { label: 'Pengaturan', to: '/app/pengaturan', icon: Settings, keys: 'g s' },
]
export const allNav = [...mainNav, ...teamNav]

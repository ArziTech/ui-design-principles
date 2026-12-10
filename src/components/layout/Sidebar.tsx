import { NavLink } from 'react-router'
import { BarChart3, CheckSquare, Handshake, LayoutDashboard, Settings, Users, X } from 'lucide-react'

const menu = [
  { label: 'Dashboard', to: '/', icon: LayoutDashboard }, { label: 'Kontak', to: '/kontak', icon: Users }, { label: 'Deals', to: '/deals', icon: Handshake },
  { label: 'Tugas', to: '/tugas', icon: CheckSquare }, { label: 'Laporan', to: '/laporan', icon: BarChart3 }, { label: 'Pengaturan', to: '/pengaturan', icon: Settings },
]

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={onClose} />}
      <aside className={`fixed inset-y-0 left-0 z-40 w-60 border-r border-slate-200 bg-white p-4 transition-transform dark:border-zinc-800 dark:bg-zinc-900 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="mb-6 flex items-center justify-between">
          <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">● Klien<span className="text-slate-900 dark:text-zinc-100">Kita</span></span>
          <button className="press grid size-11 place-items-center rounded-lg -m-2 hover:bg-slate-100 dark:hover:bg-zinc-800 lg:hidden" onClick={onClose} aria-label="Tutup menu"><X size={18} /></button>
        </div>
        <nav className="grid gap-(--gap) [--gap:--spacing(1)]">
          {menu.map(({ label, to, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={onClose}
              className={({ isActive }) => `relative flex w-full items-center gap-3 rounded-lg not-first:before:absolute not-first:before:inset-x-0 not-first:before:bottom-full not-first:before:h-(--gap) not-first:before:content-['']  px-3 py-2 text-sm font-medium ${isActive ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300' : 'text-slate-600 hover:bg-slate-100 dark:text-zinc-400 dark:hover:bg-zinc-800'}`}>
              <Icon size={18} />{label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  )
}

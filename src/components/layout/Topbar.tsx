import { Menu, Moon, Search, Sun } from 'lucide-react'
import { NotificationMenu } from './NotificationMenu'
import { ProfileMenu } from './ProfileMenu'
import { NavMenu } from './NavMenu'
import { useCrm } from '../../store/crm'

export function Topbar({ onMenu, onPalette }: { onMenu: () => void; onPalette: () => void }) {
  const { dark, toggleTheme, query, setQuery } = useCrm()
  return (
    <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <button className="press grid size-11 place-items-center rounded-lg -ml-2 hover:bg-slate-100 dark:hover:bg-zinc-800 lg:hidden" onClick={onMenu} aria-label="Buka menu"><Menu size={20} /></button>
      <NavMenu />
      <div className="relative max-w-md flex-1">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Cari deal, perusahaan, kontak…"
          className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900" />
      </div>
      <button onClick={onPalette} aria-label="Buka command palette" className="press hidden items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-2 text-xs text-slate-500 hover:bg-slate-100 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800 md:flex">
        Perintah <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-medium dark:bg-zinc-800">{/Mac/.test(navigator.platform) ? '⌘' : 'Ctrl'} K</kbd>
      </button>
      <div className="ml-auto flex items-center gap-2">
        <button onClick={toggleTheme} aria-label="Ganti tema" className="press grid size-11 place-items-center rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800"><span key={String(dark)} className="animate-icon-in grid place-items-center">{dark ? <Sun size={18} /> : <Moon size={18} />}</span></button>
        <NotificationMenu />
        <ProfileMenu />
      </div>
    </header>
  )
}

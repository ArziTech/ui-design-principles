import { useState } from 'react'
import { useNavigate } from 'react-router'
import { HelpCircle, LogOut, Moon, Settings, Sun, User } from 'lucide-react'
import { Avatar } from '../ui'
import { useClickOutside } from '../../hooks/useClickOutside'
import { useCrm } from '../../store/crm'

export function ProfileMenu() {
  const { settings, dark, toggleTheme, actions } = useCrm()
  const nav = useNavigate()
  const [open, setOpen] = useState(false)
  const ref = useClickOutside<HTMLDivElement>(open, () => setOpen(false))
  const go = (to: string) => { setOpen(false); nav(to) }
  const item = 'flex w-full items-center gap-2 rounded px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-zinc-700'

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(o => !o)} aria-label="Menu profil" aria-haspopup="menu" aria-expanded={open} className="press rounded-full focus:outline-2 focus:outline-indigo-500"><Avatar name={settings.name} /></button>
      {open && (
        <div role="menu" className="absolute right-0 top-full z-50 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-xl border border-slate-200 bg-white p-2 shadow-raised dark:border-zinc-700 dark:bg-zinc-800">
          <div className="mb-1 flex items-center gap-3 border-b border-slate-100 px-3 pb-3 pt-2 dark:border-zinc-700">
            <Avatar name={settings.name} size={40} />
            <div className="min-w-0"><p className="truncate text-sm font-semibold">{settings.name}</p><p className="truncate text-xs text-slate-500">{settings.email}</p></div>
          </div>
          <button role="menuitem" className={item} onClick={() => go('/pengaturan')}><User size={16} />Profil Saya</button>
          <button role="menuitem" className={item} onClick={() => go('/pengaturan')}><Settings size={16} />Pengaturan</button>
          <button role="menuitem" className={item} onClick={toggleTheme}>{dark ? <Sun size={16} /> : <Moon size={16} />}{dark ? 'Mode terang' : 'Mode gelap'}</button>
          <button role="menuitem" className={item} onClick={() => { setOpen(false); actions.toast('Pusat bantuan belum tersedia di versi contoh') }}><HelpCircle size={16} />Bantuan</button>
          <div className="my-1 border-t border-slate-100 dark:border-zinc-700" />
          <button role="menuitem" className={`${item} text-rose-600`} onClick={() => { setOpen(false); actions.toast('Anda telah keluar (simulasi)') }}><LogOut size={16} />Keluar</button>
        </div>
      )}
    </div>
  )
}

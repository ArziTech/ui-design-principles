import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Bell, CalendarClock, CheckSquare, Handshake, UserPlus } from 'lucide-react'
import { Tabs } from '../ui'
import { useClickOutside } from '../../hooks/useClickOutside'
import { ago } from '../../lib/time'
import { useCrm } from '../../store/crm'

const icons = { deal: Handshake, task: CheckSquare, lead: UserPlus, meeting: CalendarClock }

export function NotificationMenu() {
  const { notifs, actions } = useCrm()
  const nav = useNavigate()
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState<'Semua' | 'Belum dibaca'>('Semua')
  const ref = useClickOutside<HTMLDivElement>(open, () => setOpen(false))
  const unread = notifs.filter(n => !n.read).length
  const list = tab === 'Semua' ? notifs : notifs.filter(n => !n.read)

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(o => !o)} aria-label="Notifikasi" aria-haspopup="menu" aria-expanded={open} className="press relative grid size-11 place-items-center rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800">
        <Bell size={18} />
        {unread > 0 && <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">{unread}</span>}
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-full z-50 mt-2 w-96 max-w-[calc(100vw-2rem)] rounded-xl border border-slate-200 bg-white shadow-raised dark:border-zinc-700 dark:bg-zinc-800">
          <div className="flex items-center justify-between border-b border-slate-100 p-3 dark:border-zinc-700">
            <h3 className="text-sm font-semibold">Notifikasi</h3>
            <Tabs items={['Semua', 'Belum dibaca']} value={tab} onChange={setTab} />
          </div>
          <ul className="max-h-80 overflow-y-auto">
            {list.map(n => {
              const Icon = icons[n.type]
              return (
                <li key={n.id}>
                  <button role="menuitem" onClick={() => { actions.readNotif(n.id); setOpen(false); nav(n.to) }}
                    className={`flex w-full items-start gap-3 px-3 py-3 text-left hover:bg-slate-50 dark:hover:bg-zinc-700/60 ${n.read ? '' : 'bg-indigo-50/60 dark:bg-indigo-500/5'}`}>
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300"><Icon size={15} /></span>
                    <span className="flex-1 text-sm"><span className="block">{n.text}</span><span className="text-xs text-slate-500">{ago(n.at)}</span></span>
                    {!n.read && <span className="mt-2 h-2 w-2 rounded-full bg-indigo-500" aria-label="Belum dibaca" />}
                  </button>
                </li>
              )
            })}
            {list.length === 0 && <li className="px-3 py-10 text-center text-sm text-slate-400">{tab === 'Semua' ? 'Tidak ada notifikasi' : 'Semua sudah dibaca'}</li>}
          </ul>
          <div className="flex justify-between border-t border-slate-100 p-2 text-xs dark:border-zinc-700">
            <button disabled={unread === 0} onClick={actions.readAllNotifs} className="rounded px-2 py-1 text-indigo-600 hover:bg-slate-100 disabled:opacity-40 dark:text-indigo-300 dark:hover:bg-zinc-700">Tandai semua dibaca</button>
            <button disabled={notifs.length === 0} onClick={actions.clearNotifs} className="rounded px-2 py-1 text-rose-600 hover:bg-slate-100 disabled:opacity-40 dark:hover:bg-zinc-700">Hapus semua</button>
          </div>
        </div>
      )}
    </div>
  )
}

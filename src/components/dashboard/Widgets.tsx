import { useState } from 'react'
import { CalendarClock, Check, Mail, Phone, Plus, Trash2, Trophy, Video } from 'lucide-react'
import { Avatar, Badge, Card, ProgressBar } from '../ui'
import { activities, leaderboard, type Task } from '../../data/mock'
import { ScheduleDrawer } from '../forms/ScheduleDrawer'
import { useCrm } from '../../store/crm'

const icons = { call: Phone, mail: Mail, won: Trophy, meet: Video }

export function ActivityFeed() {
  return (
    <Card title="Aktivitas Terbaru">
      <ul className="space-y-4">
        {activities.map(a => {
          const Icon = icons[a.type]
          return (
            <li key={a.id} className="flex gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300"><Icon size={15} /></span>
              <div className="text-sm"><p><b>{a.who}</b> {a.text}</p><p className="text-xs text-slate-500">{a.time}</p></div>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}

export function TasksList() {
  const { tasks, actions } = useCrm()
  const shown = [...tasks].sort((a, b) => Number(a.done) - Number(b.done)).slice(0, 6)
  return (
    <Card title="Tugas" action={<span className="text-xs text-slate-500">{tasks.filter(t => t.done).length}/{tasks.length} selesai</span>}>
      <ul>
        {shown.map(t => <TaskRow key={t.id} pad="py-1.5" t={t} onToggle={() => actions.toggleTask(t.id)} />)}
        {shown.length === 0 && <li className="text-sm text-slate-400">Belum ada tugas.</li>}
      </ul>
    </Card>
  )
}

export function TaskRow({ t, onToggle, onDelete, pad = 'py-2' }: { t: Task; onToggle: () => void; onDelete?: () => void; pad?: string }) {
  const tone = { Tinggi: 'red', Sedang: 'amber', Rendah: 'gray' } as const
  const [leaving, setLeaving] = useState(false)
  const remove = () => { setLeaving(true); setTimeout(onDelete!, 200) }
  return (
    <li className={`animate-row-in grid transition-[grid-template-rows,opacity] duration-200 ease-out ${leaving ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr]'}`}>
      <div className="min-h-0 overflow-hidden">
        <div className={`flex items-center gap-3 ${pad}`}>
          <button onClick={onToggle} aria-label={`Tandai ${t.title}`} aria-pressed={t.done}
            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${t.done ? 'border-indigo-500 bg-indigo-500 text-white' : 'border-slate-300 dark:border-zinc-600'}`}>{t.done && <Check size={13} />}</button>
          <div className="min-w-0 flex-1"><p className={`truncate text-sm ${t.done ? 'text-slate-400 line-through' : ''}`}>{t.title}</p><p className="text-xs text-slate-500">{t.due}</p></div>
          <Badge tone={tone[t.prio]}>{t.prio}</Badge>
          {onDelete && <button onClick={remove} disabled={leaving} aria-label={`Hapus ${t.title}`} className="press grid size-11 -m-3.5 place-items-center text-slate-400 hover:text-rose-600"><Trash2 size={15} /></button>}
        </div>
      </div>
    </li>
  )
}

export function Leaderboard() {
  return (
    <Card title="Top Sales (miliar Rp)">
      <ol className="space-y-4">
        {leaderboard.map((s, i) => (
          <li key={s.name} className="flex items-center gap-3">
            <span className="w-4 text-sm font-semibold text-slate-400">{i + 1}</span><Avatar name={s.name} />
            <div className="flex-1"><div className="mb-1 flex justify-between text-sm"><span className="font-medium">{s.name}</span><span className="text-slate-500">{s.won.toFixed(2)} / {s.target.toFixed(1)}</span></div><ProgressBar value={(s.won / s.target) * 100} /></div>
          </li>
        ))}
      </ol>
    </Card>
  )
}

export function UpcomingMeetings() {
  const { meetings } = useCrm()
  const [open, setOpen] = useState(false)
  return (
    <Card title="Agenda" action={<button onClick={() => setOpen(true)} className="flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-300"><Plus size={14} />Jadwalkan</button>}>
      <ul className="space-y-3">
        {meetings.map(m => (
          <li key={m.id} className="flex items-center gap-3 rounded-lg border border-slate-100 p-3 dark:border-zinc-800">
            <CalendarClock size={18} className="text-indigo-500" />
            <div className="flex-1 text-sm"><p className="font-medium">{m.title}</p><p className="text-xs text-slate-500">bersama {m.with}</p></div>
            <span className="text-right text-sm font-semibold">{m.time}<span className="block text-xs font-normal text-slate-500">{m.day}</span></span>
          </li>
        ))}
        {meetings.length === 0 && <li className="text-sm text-slate-400">Belum ada agenda.</li>}
      </ul>
      {open && <ScheduleDrawer onClose={() => setOpen(false)} />}
    </Card>
  )
}

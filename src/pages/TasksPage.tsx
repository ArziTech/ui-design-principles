import { useState, type FormEvent } from 'react'
import { Plus } from 'lucide-react'
import { Button, Card, PageHeader, Tabs, inputCls } from '../components/ui'
import { TaskRow } from '../components/dashboard/Widgets'
import type { Task } from '../data/mock'
import { useCrm } from '../store/crm'

export default function TasksPage() {
  const { tasks, query, actions } = useCrm()
  const [tab, setTab] = useState<'Semua' | 'Aktif' | 'Selesai'>('Semua')
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [prio, setPrio] = useState<Task['prio']>('Sedang')
  const [tried, setTried] = useState(false)
  const q = query.trim().toLowerCase()
  const list = tasks.filter(t => (tab === 'Semua' || (tab === 'Selesai') === t.done) && (!q || t.title.toLowerCase().includes(q)))

  const add = (e: FormEvent) => {
    e.preventDefault()
    setTried(true)
    if (!title.trim()) return
    const due = date ? new Date(date + 'T00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) : 'Tanpa tenggat'
    actions.addTask({ title: title.trim(), due, prio })
    setTitle(''); setDate(''); setTried(false)
  }

  return (
    <>
      <PageHeader title="Tugas" subtitle={`${tasks.filter(t => !t.done).length} tugas aktif`}><Tabs items={['Semua', 'Aktif', 'Selesai']} value={tab} onChange={setTab} /></PageHeader>
      <Card>
        <form onSubmit={add} className="flex flex-wrap items-start gap-2">
          <div className="min-w-48 flex-1">
            <input aria-label="Judul tugas" className={inputCls} placeholder="Tugas baru…" value={title} onChange={e => setTitle(e.target.value)} />
            {tried && !title.trim() && <p className="mt-1 text-xs text-rose-600">Judul wajib diisi</p>}
          </div>
          <input aria-label="Tenggat" type="date" className={`${inputCls} !w-auto`} value={date} onChange={e => setDate(e.target.value)} />
          <select aria-label="Prioritas" className={`${inputCls} !w-auto`} value={prio} onChange={e => setPrio(e.target.value as Task['prio'])}><option>Tinggi</option><option>Sedang</option><option>Rendah</option></select>
          <Button type="submit"><Plus size={16} />Tambah</Button>
        </form>
      </Card>
      <Card>
        <ul>
          {list.map(t => <TaskRow key={t.id} t={t} onToggle={() => actions.toggleTask(t.id)} onDelete={() => actions.deleteTask(t.id)} />)}
          {list.length === 0 && <li className="py-6 text-center text-sm text-slate-400">Tidak ada tugas.</li>}
        </ul>
      </Card>
    </>
  )
}

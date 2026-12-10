import { useState } from 'react'
import { Search } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useApp } from '@/store/app'
import { PageHeader } from '@/components/app/shared'
import { TaskRow } from '@/components/app/TaskRow'

export default function TasksPage() {
  const { tasks, projects } = useApp()
  const [tab, setTab] = useState('semua')
  const [q, setQ] = useState('')
  const query = q.trim().toLowerCase()
  const list = tasks.filter(t => (tab === 'semua' || (tab === 'selesai') === (t.status === 'done')) && (!query || t.title.toLowerCase().includes(query)))
  const projectName = (id: string) => projects.find(p => p.id === id)?.name
  return (
    <>
      <PageHeader title="Tugas" description={`${tasks.filter(t => t.status !== 'done').length} tugas aktif dari ${tasks.length}`} />
      <Card>
        <CardContent className="grid gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Tabs value={tab} onValueChange={v => setTab(String(v))}>
              <TabsList><TabsTrigger value="semua">Semua</TabsTrigger><TabsTrigger value="aktif">Aktif</TabsTrigger><TabsTrigger value="selesai">Selesai</TabsTrigger></TabsList>
            </Tabs>
            <div className="relative w-full sm:w-64">
              <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input aria-label="Cari tugas" value={q} onChange={e => setQ(e.target.value)} placeholder="Cari tugas…" className="h-10 pl-9" />
            </div>
          </div>
          <ul className="divide-y">{list.map(t => <TaskRow key={t.id} task={t} project={projectName(t.project)} />)}</ul>
          {list.length === 0 && <p className="py-10 text-center text-sm text-muted-foreground">Tidak ada tugas yang cocok.</p>}
        </CardContent>
      </Card>
    </>
  )
}

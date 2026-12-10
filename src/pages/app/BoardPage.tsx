import { useRef, useState, type ReactNode } from 'react'
import { DragDropProvider, useDroppable } from '@dnd-kit/react'
import { isSortable, useSortable } from '@dnd-kit/react/sortable'
import { move } from '@dnd-kit/helpers'
import { CollisionPriority } from '@dnd-kit/abstract'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { statuses, type Status, type Task } from '@/data/mock'
import { cn } from '@/lib/utils'
import { useApp } from '@/store/app'
import { MemberAvatar, PageHeader, PriorityLabel, fmtDate, statusLabel } from '@/components/app/shared'

type Cols = Record<Status, number[]>

function Column({ id, children }: { id: Status; children: ReactNode }) {
  const { ref, isDropTarget } = useDroppable({ id, type: 'column', accept: ['item'], collisionPriority: CollisionPriority.Low })
  return <div ref={ref} className={cn('flex max-h-[calc(100svh-16rem)] min-h-72 flex-col rounded-xl p-2 transition-colors', isDropTarget ? 'bg-primary/10 ring-2 ring-primary/40' : 'bg-muted/60')}>{children}</div>
}

/** Whole card is the drag target; interactive children (the select) never start a drag. */
function TaskCard({ task, index, project }: { task: Task; index: number; project?: string }) {
  const { actions } = useApp()
  const { ref, isDragging } = useSortable({ id: task.id, index, group: task.status, type: 'item', accept: ['item'] })
  return (
    <div ref={ref} className={cn('cursor-grab rounded-lg border bg-card p-3 text-sm shadow-xs transition-shadow active:cursor-grabbing', isDragging ? 'z-10 shadow-raised ring-2 ring-primary' : 'hover:border-ring/50')}>
      <p className="font-medium text-pretty">{task.title}</p>
      {project && <p className="mt-1 truncate text-xs text-muted-foreground">{project}</p>}
      <div className="mt-3 flex items-center justify-between gap-2">
        <PriorityLabel p={task.priority} />
        <span className="flex items-center gap-2 text-xs tabular-nums text-muted-foreground">{fmtDate(task.due)}<MemberAvatar id={task.assignee} /></span>
      </div>
      <Select value={task.status} onValueChange={v => actions.setStatus(task.id, v as Status)}>
        <SelectTrigger size="sm" aria-label={`Pindahkan ${task.title}`} className="mt-3 w-full text-xs"><SelectValue>{`Pindah ke: ${statusLabel[task.status]}`}</SelectValue></SelectTrigger>
        <SelectContent>{statuses.map(s => <SelectItem key={s.id} value={s.id}>{s.label}</SelectItem>)}</SelectContent>
      </Select>
    </div>
  )
}

export default function BoardPage() {
  const { tasks, projects, actions } = useApp()
  const [project, setProject] = useState('all')
  const [cols, setCols] = useState<Cols | null>(null)
  const live = useRef<Cols | null>(null)

  const shown = tasks.filter(t => project === 'all' || t.project === project)
  const byId = new Map(tasks.map(t => [t.id, t]))
  const columnsNow = () => Object.fromEntries(statuses.map(s => [s.id, shown.filter(t => t.status === s.id).map(t => t.id)])) as Cols
  const projectName = (id: string) => projects.find(p => p.id === id)?.name

  return (
    <>
      <PageHeader title="Papan" description="Seret kartu antar kolom. Kartu lain bergeser memberi ruang.">
        <Select value={project} onValueChange={v => setProject(String(v))}>
          <SelectTrigger aria-label="Filter proyek" className="h-10 w-56"><SelectValue>{project === 'all' ? 'Semua proyek' : projectName(project)}</SelectValue></SelectTrigger>
          <SelectContent><SelectItem value="all">Semua proyek</SelectItem>{projects.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}</SelectContent>
        </Select>
      </PageHeader>

      <DragDropProvider
        onDragStart={() => { const c = columnsNow(); live.current = c; setCols(c) }}
        onDragOver={e => { if (live.current) { live.current = move(live.current, e); setCols(live.current) } }}
        onDragEnd={e => {
          const c = live.current
          live.current = null
          setCols(null)
          const src = e.operation.source
          if (e.canceled || !c || !src || !isSortable(src)) return
          // Read the final position from our own live columns: `src.group` is not updated when the pointer
          // is over a column (gap, header, empty area) instead of a card, which made those drops snap back.
          const id = Number(src.id)
          const status = statuses.find(s => c[s.id].includes(id))?.id
          if (!status) return
          actions.placeTask(id, status, c[status][c[status].indexOf(id) + 1] ?? null)
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statuses.map(s => {
            const list = (cols ? cols[s.id] : shown.filter(t => t.status === s.id).map(t => t.id)).map(id => byId.get(id)).filter((t): t is Task => !!t)
            return (
              <Column key={s.id} id={s.id}>
                <div className="mb-2 flex items-center justify-between px-1 py-1 text-sm font-medium">
                  <span>{s.label}</span><span className="tabular-nums text-muted-foreground">{list.length}</span>
                </div>
                <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-contain pb-1 [scrollbar-width:thin]">
                  {list.map((t, i) => <TaskCard key={t.id} task={t} index={i} project={project === 'all' ? projectName(t.project) : undefined} />)}
                  {list.length === 0 && (
                    <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-lg border border-dashed px-3 py-6 text-xs text-muted-foreground">
                      <div aria-hidden className="pattern pattern-diagonal pattern-fade-ellipse [--pat-size:8px]" />
                      <span className="relative">Seret kartu ke sini</span>
                    </div>
                  )}
                </div>
              </Column>
            )
          })}
        </div>
      </DragDropProvider>
    </>
  )
}

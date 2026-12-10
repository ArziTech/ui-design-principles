import { useRef, useState, type ReactNode } from 'react'
import { Plus } from 'lucide-react'
import { DragDropProvider, useDroppable } from '@dnd-kit/react'
import { isSortable, useSortable } from '@dnd-kit/react/sortable'
import { move } from '@dnd-kit/helpers'
import { CollisionPriority } from '@dnd-kit/abstract'
import { Avatar, Badge, Card, inputCls, stageTone } from '../ui'
import { DealForm } from '../forms/DealForm'
import { owners, rupiahShort, stages, type Deal, type Stage } from '../../data/mock'
import { useCrm } from '../../store/crm'

export function PipelineBoard() {
  const { deals, query, actions } = useCrm()
  const [owner, setOwner] = useState('Semua')
  const [cols, setCols] = useState<Record<Stage, number[]> | null>(null)
  const live = useRef<Record<Stage, number[]> | null>(null)
  const [form, setForm] = useState<{ deal?: Deal; stage?: Stage } | null>(null)
  const q = query.trim().toLowerCase()
  const shown = deals.filter(d => (owner === 'Semua' || d.owner === owner) && (!q || [d.company, d.name, d.owner].some(s => s.toLowerCase().includes(q))))

  const byId = new Map(deals.map(d => [d.id, d]))
  const columnsNow = () => Object.fromEntries(stages.map(st => [st, shown.filter(d => d.stage === st).map(d => d.id)])) as Record<Stage, number[]>

  return (
    <Card title="Pipeline Deal" action={
      <select aria-label="Filter pemilik" value={owner} onChange={e => setOwner(e.target.value)} className={`${inputCls} !w-auto !py-1 text-xs`}>
        <option>Semua</option>{owners.map(o => <option key={o}>{o}</option>)}
      </select>}>
      <DragDropProvider
        onDragStart={() => { const c = columnsNow(); live.current = c; setCols(c) }}
        onDragOver={e => { if (live.current) { live.current = move(live.current, e); setCols(live.current) } }}
        onDragEnd={e => {
          const c = live.current
          live.current = null
          setCols(null)
          const src = e.operation.source
          if (e.canceled || !c || !src || !isSortable(src) || src.group == null) return
          const id = Number(src.id), stage = src.group as Stage, d = byId.get(id)
          if (d) actions.placeDeal(id, stage, c[stage][src.index + 1] ?? null, d.stage !== stage)
        }}>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {stages.map(s => {
          const list = (cols ? cols[s] : shown.filter(d => d.stage === s).map(d => d.id)).map(id => byId.get(id)).filter((d): d is Deal => !!d)
          return (
            <Column key={s} id={s}>
              <div className="mb-2 flex items-center justify-between px-1">
                <div><Badge tone={stageTone[s]}>{s}</Badge> <span className="text-xs text-slate-500">{list.length}</span>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-zinc-400">{rupiahShort(list.reduce((a, d) => a + d.value, 0))}</p></div>
                <button onClick={() => setForm({ stage: s })} aria-label={`Tambah deal di ${s}`} className="press grid size-11 -m-3.5 place-items-center rounded text-slate-500 hover:bg-slate-200 dark:hover:bg-zinc-800"><Plus size={16} /></button>
              </div>
              <div className="min-h-16 space-y-2">
                {list.map((d, i) => (
                  <DealCard key={d.id} id={d.id} index={i} stage={s} onOpen={() => setForm({ deal: d })}>
                    <p className="text-sm font-medium">{d.company}</p>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">{d.name}</p>
                    <div className="mt-2 flex items-center justify-between"><span className="text-xs font-semibold">{rupiahShort(d.value)}</span><Avatar name={d.owner} size={22} /></div>
                    <select aria-label={`Pindahkan ${d.company}`} value={d.stage} onChange={e => actions.moveDeal(d.id, e.target.value as Stage)} className={`${inputCls} mt-2 !py-1 text-xs`}>
                      {stages.map(x => <option key={x} value={x}>Pindah ke: {x}</option>)}
                    </select>
                  </DealCard>
                ))}
                {list.length === 0 && (
                  <div className="relative overflow-hidden rounded border border-dashed border-slate-300 px-3 py-4 text-xs text-slate-400 dark:border-zinc-700">
                    <div aria-hidden className="pattern pattern-diagonal pattern-fade-ellipse [--pat-size:8px]" />
                    <span className="relative">Seret deal ke sini</span>
                  </div>
                )}
              </div>
            </Column>
          )
        })}
      </div>
      </DragDropProvider>
      {form && <DealForm deal={form.deal} defaultStage={form.stage} onClose={() => setForm(null)} />}
    </Card>
  )
}

function Column({ id, children }: { id: Stage; children: ReactNode }) {
  const { ref, isDropTarget } = useDroppable({ id, type: 'column', accept: ['item'], collisionPriority: CollisionPriority.Low })
  return <div ref={ref} className={`rounded-lg p-2 transition-colors ${isDropTarget ? 'bg-indigo-100 ring-2 ring-indigo-400 dark:bg-indigo-500/10' : 'bg-slate-50 dark:bg-zinc-800/40'}`}>{children}</div>
}

function DealCard({ id, index, stage, onOpen, children }: { id: number; index: number; stage: Stage; onOpen: () => void; children: ReactNode }) {
  const { ref, isDragging } = useSortable({ id, index, group: stage, type: 'item', accept: ['item'] })
  return (
    <div ref={ref} role="button" tabIndex={0}
      onClick={e => { if (!(e.target as HTMLElement).closest('select')) onOpen() }}
      onKeyDown={e => { if (e.target === e.currentTarget && e.key === 'Enter') onOpen() }}
      className={`cursor-grab rounded-lg border border-slate-200 bg-white p-3 transition-shadow active:cursor-grabbing dark:border-zinc-700 dark:bg-zinc-800 ${isDragging ? 'z-10 shadow-raised ring-2 ring-indigo-400' : 'hover:border-indigo-300 dark:hover:border-zinc-600'}`}>
      {children}
    </div>
  )
}

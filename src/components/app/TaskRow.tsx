import { useState } from 'react'
import { Check, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { memberName, type Task } from '@/data/mock'
import { cn } from '@/lib/utils'
import { MemberAvatar, PriorityLabel, fmtDate } from './shared'
import { useApp } from '@/store/app'

/** Row that collapses before the real delete runs (microinteractions.md: animated undo). Spacing lives inside the collapsing wrapper. */
export function TaskRow({ task, project, deletable = true }: { task: Task; project?: string; deletable?: boolean }) {
  const { actions } = useApp()
  const [leaving, setLeaving] = useState(false)
  const done = task.status === 'done'
  const remove = () => { setLeaving(true); window.setTimeout(() => actions.deleteTask(task.id), 200) }
  return (
    <li className={cn('animate-row-in grid transition-[grid-template-rows,opacity] duration-200 ease-out', leaving ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr]')}>
      <div className="min-h-0 overflow-hidden">
        <div className="flex items-center gap-3 py-2">
          <button
            type="button" role="checkbox" aria-checked={done} aria-label={`Tandai ${task.title}`} onClick={() => actions.toggleTask(task.id)}
            className={cn('press relative grid size-5 shrink-0 place-items-center rounded border before:absolute before:-inset-[13px] before:content-[\'\']', done ? 'border-primary bg-primary text-primary-foreground' : 'border-input')}
          >{done && <Check className="size-3.5" />}</button>
          <div className="min-w-0 flex-1">
            <p className={cn('truncate text-sm', done && 'text-muted-foreground line-through')}>{task.title}</p>
            <p className="truncate text-xs text-muted-foreground">{project ? `${project} · ` : ''}{memberName(task.assignee)} · {fmtDate(task.due)}</p>
          </div>
          <PriorityLabel p={task.priority} />
          <MemberAvatar id={task.assignee} className="hidden sm:flex" />
          {deletable && <Button variant="ghost" size="icon-sm" aria-label={`Hapus ${task.title}`} disabled={leaving} onClick={remove} className="-my-1 text-muted-foreground hover:text-destructive"><Trash2 /></Button>}
        </div>
      </div>
    </li>
  )
}

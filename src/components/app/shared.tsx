import type { ReactNode } from 'react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { memberName, type Priority, type ProjectState, type Status } from '@/data/mock'
import { cn } from '@/lib/utils'

export const initials = (name: string) => name.split(' ').map(w => w[0]).slice(0, 2).join('')

/** Neutral avatar: initials only, no per-person hue (color-balance.md). */
export function MemberAvatar({ id, className }: { id: string; className?: string }) {
  return <Avatar className={cn('size-6', className)}><AvatarFallback className="text-[0.625rem] font-semibold">{initials(memberName(id))}</AvatarFallback></Avatar>
}

export function PageHeader({ title, description, children }: { title: string; description?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  )
}

const stateTone: Record<ProjectState, string> = {
  Berjalan: 'bg-primary/10 text-brand',
  Berisiko: 'bg-destructive/10 text-destructive',
  Direncanakan: 'bg-muted text-muted-foreground',
  Selesai: 'bg-success/10 text-success',
}
export function StateBadge({ state }: { state: ProjectState }) {
  return <Badge variant="secondary" className={cn('rounded-md', stateTone[state])}>{state}</Badge>
}

const prioTone: Record<Priority, string> = { Tinggi: 'text-destructive', Sedang: 'text-foreground', Rendah: 'text-muted-foreground' }
export function PriorityLabel({ p }: { p: Priority }) {
  return <span className={cn('inline-flex items-center gap-1.5 text-xs font-medium', prioTone[p])}><span aria-hidden className={cn('size-1.5 rounded-full bg-current', p === 'Rendah' && 'opacity-50')} />{p}</span>
}

export const statusLabel: Record<Status, string> = { todo: 'Antrean', doing: 'Dikerjakan', review: 'Ditinjau', done: 'Selesai' }

export const fmtDate = (iso: string) => new Date(iso + 'T00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })

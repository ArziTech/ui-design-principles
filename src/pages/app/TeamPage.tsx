import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { members } from '@/data/mock'
import { useApp } from '@/store/app'
import { MemberAvatar, PageHeader } from '@/components/app/shared'
import { cn } from '@/lib/utils'

export default function TeamPage() {
  const { tasks } = useApp()
  return (
    <>
      <PageHeader title="Tim" description="Beban kerja berdasarkan tugas yang masih terbuka." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {members.map(m => {
          const open = tasks.filter(t => t.assignee === m.id && t.status !== 'done').length
          const high = tasks.filter(t => t.assignee === m.id && t.status !== 'done' && t.priority === 'Tinggi').length
          const over = m.capacity >= 90
          return (
            <Card key={m.id}>
              <CardContent className="grid gap-4">
                <div className="flex items-center gap-3">
                  <MemberAvatar id={m.id} className="size-10 text-sm" />
                  <div className="min-w-0"><p className="truncate font-medium">{m.name}</p><p className="truncate text-sm text-muted-foreground">{m.role}</p></div>
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm"><span className="text-muted-foreground">Kapasitas terpakai</span><span className={cn('font-medium tabular-nums', over && 'text-destructive')}>{m.capacity}%</span></div>
                  <Progress value={m.capacity} className={cn(over && '[&_[data-slot=progress-indicator]]:bg-destructive')} />
                </div>
                <dl className="grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg bg-muted/60 p-3"><dt className="text-xs text-muted-foreground">Tugas terbuka</dt><dd className="mt-0.5 text-lg font-semibold tabular-nums">{open}</dd></div>
                  <div className="rounded-lg bg-muted/60 p-3"><dt className="text-xs text-muted-foreground">Prioritas tinggi</dt><dd className="mt-0.5 text-lg font-semibold tabular-nums">{high}</dd></div>
                </dl>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </>
  )
}

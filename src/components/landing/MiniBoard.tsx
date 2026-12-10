import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const cols = [
  { label: 'Antrean', items: [{ t: 'Tulis panduan token', who: 'AR', p: 'Rendah' }, { t: 'Uji layar pembaca', who: 'EW', p: 'Tinggi' }] },
  { label: 'Dikerjakan', items: [{ t: 'Alur onboarding', who: 'CL', p: 'Tinggi' }, { t: 'Bottom navigation', who: 'BP', p: 'Sedang' }] },
  { label: 'Ditinjau', items: [{ t: 'Audit kontras warna', who: 'CL', p: 'Sedang' }] },
]

/** Static board built from the real components, reused by the hero preview and the feature cards. */
export function MiniBoard({ className, empty = false }: { className?: string; empty?: boolean }) {
  return (
    <div className={cn('grid grid-cols-3 gap-2', className)}>
      {cols.map((c, i) => (
        <div key={c.label} className="rounded-lg bg-muted/60 p-2">
          <div className="mb-2 flex items-center justify-between px-1 text-xs font-medium">
            <span>{c.label}</span><span className="tabular-nums text-muted-foreground">{c.items.length}</span>
          </div>
          <div className="space-y-2">
            {c.items.map(it => (
              <div key={it.t} className="rounded-lg border bg-card p-2 text-xs shadow-xs">
                <p className="font-medium text-pretty">{it.t}</p>
                <div className="mt-2 flex items-center justify-between">
                  <Badge variant="secondary" className="h-5 rounded-sm px-1.5 text-[0.6875rem]">{it.p}</Badge>
                  <Avatar className="size-5"><AvatarFallback className="text-[0.625rem]">{it.who}</AvatarFallback></Avatar>
                </div>
              </div>
            ))}
            {empty && i === 2 && (
              <div className="relative overflow-hidden rounded border border-dashed px-2 py-3 text-[0.6875rem] text-muted-foreground">
                <div aria-hidden className="pattern pattern-diagonal pattern-fade-ellipse [--pat-size:8px]" />
                <span className="relative">Seret kartu ke sini</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

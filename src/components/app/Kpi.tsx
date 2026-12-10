import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Area, AreaChart } from 'recharts'
import { Card } from '@/components/ui/card'
import { ChartContainer, type ChartConfig } from '@/components/ui/chart'
import { useTween } from '@/hooks/useTween'
import { cn } from '@/lib/utils'

const cfg = { v: { label: 'Nilai', color: 'var(--chart-1)' } } satisfies ChartConfig

/** Number is tweened from a numeric value (never from a preformatted string) and uses tabular-nums. */
export function Kpi({ label, value, format = n => String(Math.round(n)), delta, goodWhenUp = true, spark }: { label: string; value: number; format?: (n: number) => string; delta: number; goodWhenUp?: boolean; spark: number[] }) {
  const shown = useTween(value)
  const up = delta >= 0
  const good = up === goodWhenUp
  return (
    <Card className="gap-0 p-5">
      <p className="text-sm text-muted-foreground">{label}</p>
      <div className="mt-2 flex items-end justify-between gap-3">
        <div>
          <p className="text-3xl font-semibold tracking-tight tabular-nums">{format(shown)}</p>
          <p className={cn('mt-1 flex items-center text-xs font-medium', good ? 'text-success' : 'text-destructive')}>
            {up ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}{Math.abs(delta)}% vs sprint lalu
          </p>
        </div>
        <ChartContainer config={cfg} className="h-12 w-24 aspect-auto">
          <AreaChart data={spark.map((v, i) => ({ i, v }))} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
            <Area dataKey="v" type="monotone" stroke="var(--color-v)" fill="var(--color-v)" fillOpacity={0.12} strokeWidth={2} isAnimationActive={false} dot={false} />
          </AreaChart>
        </ChartContainer>
      </div>
    </Card>
  )
}

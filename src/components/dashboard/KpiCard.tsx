import { Area, AreaChart, ResponsiveContainer } from 'recharts'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Card } from '../ui'
import { useTween } from '../../hooks/useTween'

export function KpiCard({ label, value, format, delta, spark }: { label: string; value: number; format: (n: number) => string; delta: number; spark: number[] }) {
  const shown = useTween(value)
  const up = delta >= 0
  const color = up ? '#10b981' : '#f43f5e'
  return (
    <Card>
      <p className="text-sm text-slate-500 dark:text-zinc-400">{label}</p>
      <div className="mt-1 flex items-end justify-between">
        <div>
          <p className="text-2xl font-bold tabular-nums">{format(shown)}</p>
          <p className={`mt-1 flex items-center text-xs font-medium ${up ? 'text-emerald-600' : 'text-rose-600'}`}>
            {up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}{Math.abs(delta)}% vs bulan lalu
          </p>
        </div>
        <div className="h-12 w-24">
          <ResponsiveContainer>
            <AreaChart data={spark.map((v, i) => ({ i, v }))}>
              <Area type="monotone" dataKey="v" stroke={color} fill={color} fillOpacity={0.15} strokeWidth={2} isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Card>
  )
}

import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, XAxis, YAxis } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { members, velocity, workload } from '@/data/mock'
import { useApp } from '@/store/app'
import { PageHeader } from '@/components/app/shared'

const velCfg = { rencana: { label: 'Rencana', color: 'var(--chart-2)' }, selesai: { label: 'Selesai', color: 'var(--chart-1)' } } satisfies ChartConfig
const loadCfg = { tugas: { label: 'Tugas terbuka', color: 'var(--chart-1)' } } satisfies ChartConfig
const shares = ['var(--chart-1)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-2)']

export default function ReportsPage() {
  const { tasks } = useApp()
  const [range, setRange] = useState('6')
  const data = velocity.slice(range === '6' ? -6 : -7)
  const perMember = members.map(m => ({ name: m.name.split(' ')[0], tugas: tasks.filter(t => t.assignee === m.id && t.status !== 'done').length }))
  const total = workload.reduce((a, b) => a + b.value, 0)
  return (
    <>
      <PageHeader title="Laporan" description="Ringkasan performa sprint dan beban kerja.">
        <Tabs value={range} onValueChange={v => setRange(String(v))}><TabsList><TabsTrigger value="6">6 sprint</TabsTrigger><TabsTrigger value="7">7 sprint</TabsTrigger></TabsList></Tabs>
      </PageHeader>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Kecepatan sprint</CardTitle><CardDescription>Poin rencana dibanding poin selesai</CardDescription></CardHeader>
          <CardContent>
            <ChartContainer config={velCfg} className="h-72 w-full">
              <BarChart data={data} margin={{ left: -16, right: 8 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="sprint" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="rencana" fill="var(--color-rencana)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="selesai" fill="var(--color-selesai)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Status pekerjaan</CardTitle><CardDescription>Sebaran poin sprint 14</CardDescription></CardHeader>
          <CardContent>
            <ChartContainer config={{}} className="mx-auto h-48 w-full">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                <Pie data={workload} dataKey="value" nameKey="name" innerRadius={52} outerRadius={80} paddingAngle={2} stroke="none">
                  {workload.map((_, i) => <Cell key={i} fill={shares[i]} />)}
                </Pie>
              </PieChart>
            </ChartContainer>
            <ul className="mt-4 grid gap-2 text-sm">
              {workload.map((w, i) => (
                <li key={w.name} className="flex items-center justify-between"><span className="flex items-center gap-2"><span aria-hidden className="size-2.5 rounded-sm" style={{ background: shares[i] }} />{w.name}</span><span className="tabular-nums text-muted-foreground">{Math.round((w.value / total) * 100)}%</span></li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader><CardTitle>Tugas terbuka per anggota</CardTitle><CardDescription>Membantu menyeimbangkan beban sebelum tenggat</CardDescription></CardHeader>
          <CardContent>
            <ChartContainer config={loadCfg} className="h-56 w-full">
              <BarChart data={perMember} margin={{ left: -16, right: 8 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis allowDecimals={false} tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="tugas" fill="var(--color-tugas)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </>
  )
}

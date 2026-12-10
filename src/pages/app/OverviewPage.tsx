import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, XAxis, YAxis } from 'recharts'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { burndown, kpiSpark, memberName, velocity } from '@/data/mock'
import { useApp } from '@/store/app'
import { Kpi } from '@/components/app/Kpi'
import { MemberAvatar, PageHeader, StateBadge, fmtDate } from '@/components/app/shared'
import { TaskRow } from '@/components/app/TaskRow'
import { ago } from '@/lib/time'

const TODAY = '2026-12-10'
const burnCfg = { ideal: { label: 'Ideal', color: 'var(--chart-2)' }, sisa: { label: 'Sisa', color: 'var(--chart-1)' } } satisfies ChartConfig
const velCfg = { rencana: { label: 'Rencana', color: 'var(--chart-2)' }, selesai: { label: 'Selesai', color: 'var(--chart-1)' } } satisfies ChartConfig

export default function OverviewPage() {
  const { tasks, projects, activity, settings } = useApp()
  const [loading, setLoading] = useState(true)
  const [range, setRange] = useState('burndown')
  useEffect(() => { const t = window.setTimeout(() => setLoading(false), 450); return () => window.clearTimeout(t) }, [])

  const done = tasks.filter(t => t.status === 'done').length
  const active = tasks.length - done
  const late = tasks.filter(t => t.status !== 'done' && t.due < TODAY).length
  const mine = tasks.filter(t => t.assignee === 'aulia' && t.status !== 'done').slice(0, 5)
  const upcoming = tasks.filter(t => t.status !== 'done').sort((a, b) => a.due.localeCompare(b.due)).slice(0, 4)
  const risky = projects.filter(p => p.state === 'Berisiko')
  const projectName = (id: string) => projects.find(p => p.id === id)?.name

  return (
    <>
      <PageHeader title={`Halo, ${settings.name.split(' ')[0]}`} description={risky.length ? `${risky.length} proyek butuh perhatian hari ini.` : 'Semua proyek berjalan sesuai rencana.'}>
        <Button variant="outline" render={<Link to="/app/laporan" />} nativeButton={false}>Lihat laporan</Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {loading ? [0, 1, 2, 3].map(i => <Skeleton key={i} className="h-32 rounded-xl" />) : (
          <>
            <Kpi label="Tugas selesai" value={done} delta={12} spark={kpiSpark.selesai} />
            <Kpi label="Tugas aktif" value={active} delta={-6} goodWhenUp={false} spark={kpiSpark.aktif} />
            <Kpi label="Terlambat" value={late} delta={-25} goodWhenUp={false} spark={kpiSpark.terlambat} />
            <Kpi label="Kecepatan (poin)" value={44} delta={8} spark={kpiSpark.kecepatan} />
          </>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{range === 'burndown' ? 'Burndown Sprint 14' : 'Kecepatan per sprint'}</CardTitle>
            <CardDescription>{range === 'burndown' ? 'Sisa poin terhadap garis ideal' : 'Poin rencana vs selesai'}</CardDescription>
            <CardAction><Tabs value={range} onValueChange={v => setRange(String(v))}><TabsList><TabsTrigger value="burndown">Burndown</TabsTrigger><TabsTrigger value="velocity">Kecepatan</TabsTrigger></TabsList></Tabs></CardAction>
          </CardHeader>
          <CardContent>
            {range === 'burndown' ? (
              <ChartContainer config={burnCfg} className="h-64 w-full">
                <AreaChart data={burndown} margin={{ left: -16, right: 8 }}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis dataKey="hari" tickLine={false} axisLine={false} tickMargin={8} />
                  <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Line dataKey="ideal" type="linear" stroke="var(--color-ideal)" strokeDasharray="5 4" strokeWidth={2} dot={false} />
                  <Area dataKey="sisa" type="monotone" stroke="var(--color-sisa)" fill="var(--color-sisa)" fillOpacity={0.12} strokeWidth={2.5} connectNulls={false} />
                </AreaChart>
              </ChartContainer>
            ) : (
              <ChartContainer config={velCfg} className="h-64 w-full">
                <BarChart data={velocity} margin={{ left: -16, right: 8 }}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis dataKey="sprint" tickLine={false} axisLine={false} tickMargin={8} />
                  <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Bar dataKey="rencana" fill="var(--color-rencana)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="selesai" fill="var(--color-selesai)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ChartContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Proyek aktif</CardTitle><CardDescription>Progres terhadap tenggat</CardDescription></CardHeader>
          <CardContent>
            <ul className="space-y-5">
              {projects.filter(p => p.state !== 'Selesai').slice(0, 4).map(p => (
                <li key={p.id}>
                  <div className="flex items-center justify-between gap-2"><Link to="/app/proyek" className="truncate text-sm font-medium hover:underline">{p.name}</Link><StateBadge state={p.state} /></div>
                  <div className="mt-2 flex items-center gap-3"><Progress value={p.progress} className="flex-1" /><span className="w-9 text-right text-xs tabular-nums text-muted-foreground">{p.progress}%</span></div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3 lg:items-start">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Tugas saya</CardTitle><CardDescription>{mine.length} tugas belum selesai</CardDescription>
            <CardAction><Button variant="text" size="sm" render={<Link to="/app/tugas" />} nativeButton={false}>Semua tugas <ArrowRight /></Button></CardAction>
          </CardHeader>
          <CardContent>
            <ul className="divide-y">{mine.map(t => <TaskRow key={t.id} task={t} project={projectName(t.project)} />)}</ul>
            {mine.length === 0 && <p className="py-8 text-center text-sm text-muted-foreground">Tidak ada tugas yang menunggu. Nikmati harinya.</p>}
          </CardContent>
        </Card>
        <div className="grid content-start gap-4">
          <Card>
            <CardHeader><CardTitle>Tenggat terdekat</CardTitle></CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {upcoming.map(t => (
                  <li key={t.id} className="flex items-center justify-between gap-3 text-sm">
                    <span className="min-w-0"><span className="block truncate">{t.title}</span><span className="text-xs text-muted-foreground">{memberName(t.assignee)}</span></span>
                    <span className={`shrink-0 text-xs font-medium tabular-nums ${t.due < TODAY ? 'text-destructive' : t.due === TODAY ? 'text-warning' : 'text-muted-foreground'}`}>{fmtDate(t.due)}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Aktivitas tim</CardTitle></CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {activity.map(a => (
                  <li key={a.id} className="flex items-start gap-3 text-sm">
                    <MemberAvatar id={a.who} className="mt-0.5" />
                    <span className="min-w-0 text-pretty"><span className="font-medium">{memberName(a.who).split(' ')[0]}</span> {a.text}<span className="block text-xs text-muted-foreground">{ago(a.at)}</span></span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}

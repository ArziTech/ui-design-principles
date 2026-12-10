import { useEffect, useState } from 'react'
import { KpiCard } from '../components/dashboard/KpiCard'
import { LeadSourceChart, RevenueChart, SalesFunnel } from '../components/dashboard/Charts'
import { PipelineBoard } from '../components/dashboard/PipelineBoard'
import { DealsTable } from '../components/dashboard/DealsTable'
import { ActivityFeed, Leaderboard, TasksList, UpcomingMeetings } from '../components/dashboard/Widgets'
import { PageHeader, Skeleton } from '../components/ui'
import { kpis, rupiahShort } from '../data/mock'

const int = (n: number) => String(Math.round(n))
const pct = (n: number) => `${n.toFixed(1).replace('.', ',')}%`
import { useCrm } from '../store/crm'

export default function DashboardPage() {
  const { deals } = useCrm()
  const [loading, setLoading] = useState(true)
  useEffect(() => { const t = setTimeout(() => setLoading(false), 500); return () => clearTimeout(t) }, [])

  const won = deals.filter(d => d.stage === 'Menang')
  const live = [
    { value: won.reduce((a, d) => a + d.value, 0), format: rupiahShort },
    { value: deals.length - won.length, format: int },
    { value: deals.filter(d => d.stage === 'Lead').length, format: int },
    { value: deals.length ? (won.length / deals.length) * 100 : 0, format: pct },
  ]

  return (
    <>
      <PageHeader title="Dashboard" subtitle="Ringkasan performa penjualan — data contoh." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {loading ? [0, 1, 2, 3].map(i => <Skeleton key={i} className="h-28" />) : kpis.map((k, i) => <KpiCard key={k.label} {...k} {...live[i]} />)}
      </div>
      <div className="grid gap-4 lg:grid-cols-3"><div className="lg:col-span-2"><RevenueChart /></div><LeadSourceChart /></div>
      <PipelineBoard />
      <div className="grid gap-4 lg:grid-cols-3"><div className="lg:col-span-2"><DealsTable /></div><SalesFunnel /></div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4"><ActivityFeed /><TasksList /><Leaderboard /><UpcomingMeetings /></div>
    </>
  )
}

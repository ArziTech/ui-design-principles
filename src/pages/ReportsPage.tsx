import { useState } from 'react'
import { Download } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Button, Card, PageHeader, inputCls } from '../components/ui'
import { RevenueChart, axis, palette, tip } from '../components/dashboard/Charts'
import { owners, rupiah, rupiahShort, stages } from '../data/mock'
import { downloadCsv } from '../lib/csv'
import { useCrm } from '../store/crm'

export default function ReportsPage() {
  const { deals, actions } = useCrm()
  const [owner, setOwner] = useState('Semua')
  const list = owner === 'Semua' ? deals : deals.filter(d => d.owner === owner)
  const won = list.filter(d => d.stage === 'Menang')
  const sum = (a: typeof list) => a.reduce((s, d) => s + d.value, 0)

  const byStage = stages.map(s => ({ name: s, nilai: sum(list.filter(d => d.stage === s)) / 1e6 }))
  const byOwner = owners.map(o => ({ name: o.split(' ')[0], menang: sum(deals.filter(d => d.owner === o && d.stage === 'Menang')) / 1e6, pipeline: sum(deals.filter(d => d.owner === o && d.stage !== 'Menang')) / 1e6 }))
  const split = [{ name: 'Menang', value: won.length }, { name: 'Belum menang', value: list.length - won.length }]

  const exportCsv = () => {
    downloadCsv('deals.csv', [['ID', 'Perusahaan', 'Deal', 'Pemilik', 'Tahap', 'Nilai', 'Probabilitas', 'Target tutup'], ...list.map(d => [d.id, d.company, d.name, d.owner, d.stage, d.value, `${d.prob}%`, d.close])])
    actions.toast(`${list.length} deal diekspor ke deals.csv`)
  }

  return (
    <>
      <PageHeader title="Laporan" subtitle="Analisis pipeline dan performa tim.">
        <select aria-label="Filter pemilik" value={owner} onChange={e => setOwner(e.target.value)} className={`${inputCls} !w-auto`}><option>Semua</option>{owners.map(o => <option key={o}>{o}</option>)}</select>
        <Button variant="ghost" onClick={exportCsv}><Download size={16} />Ekspor CSV</Button>
      </PageHeader>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[['Jumlah deal', String(list.length)], ['Nilai pipeline', rupiahShort(sum(list))], ['Nilai menang', rupiahShort(sum(won))], ['Win rate', `${list.length ? Math.round((won.length / list.length) * 100) : 0}%`]].map(([l, v]) => (
          <Card key={l}><p className="text-sm text-slate-500 dark:text-zinc-400">{l}</p><p className="mt-1 text-2xl font-bold">{v}</p></Card>
        ))}
      </div>
      <RevenueChart />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Nilai per tahap (juta Rp)"><div className="h-64"><ResponsiveContainer><BarChart data={byStage}>
          <CartesianGrid stroke="var(--grid)" vertical={false} /><XAxis dataKey="name" {...axis} /><YAxis {...axis} width={40} />
          <Tooltip {...tip} formatter={(v) => rupiah(Number(v) * 1e6)} cursor={{ fill: 'var(--grid)', opacity: 0.4 }} /><Bar dataKey="nilai" name="Nilai" fill={palette[0]} radius={[6, 6, 0, 0]} />
        </BarChart></ResponsiveContainer></div></Card>
        <Card title="Win / belum menang"><div className="h-64"><ResponsiveContainer><PieChart>
          <Pie data={split} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2} stroke="none">{split.map((_, i) => <Cell key={i} fill={[palette[1], palette[2]][i]} />)}</Pie>
          <Tooltip {...tip} /><Legend wrapperStyle={{ fontSize: 12 }} />
        </PieChart></ResponsiveContainer></div></Card>
      </div>
      <Card title="Performa per sales (juta Rp)"><div className="h-72"><ResponsiveContainer><BarChart data={byOwner}>
        <CartesianGrid stroke="var(--grid)" vertical={false} /><XAxis dataKey="name" {...axis} /><YAxis {...axis} width={40} />
        <Tooltip {...tip} cursor={{ fill: 'var(--grid)', opacity: 0.4 }} /><Legend wrapperStyle={{ fontSize: 12 }} />
        <Bar dataKey="menang" name="Menang" stackId="a" fill={palette[1]} /><Bar dataKey="pipeline" name="Pipeline" stackId="a" fill={palette[0]} radius={[6, 6, 0, 0]} />
      </BarChart></ResponsiveContainer></div></Card>
    </>
  )
}

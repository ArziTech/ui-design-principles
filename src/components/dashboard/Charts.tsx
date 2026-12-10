import { useState } from 'react'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Card, Tabs } from '../ui'
import { leadSources, revenue, stages } from '../../data/mock'
import { useCrm } from '../../store/crm'

export const tip = { contentStyle: { background: 'var(--tip-bg)', border: '1px solid var(--tip-bd)', color: 'var(--tip-fg)', borderRadius: 8, fontSize: 12 }, itemStyle: { color: 'var(--tip-fg)' } }
export const axis = { stroke: 'var(--axis)', fontSize: 12, tickLine: false, axisLine: false } as const
export const palette = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#06b6d4']

export function RevenueChart() {
  const [range, setRange] = useState<'6 Bln' | '12 Bln'>('12 Bln')
  const data = range === '6 Bln' ? revenue.slice(-6) : revenue
  return (
    <Card title="Pendapatan vs Target (juta Rp)" action={<Tabs items={['6 Bln', '12 Bln']} value={range} onChange={setRange} />} className="h-full">
      <div className="h-72">
        <ResponsiveContainer>
          <AreaChart data={data}>
            <defs><linearGradient id="rev" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6366f1" stopOpacity={0.35} /><stop offset="100%" stopColor="#6366f1" stopOpacity={0} /></linearGradient></defs>
            <CartesianGrid stroke="var(--grid)" vertical={false} />
            <XAxis dataKey="month" {...axis} /><YAxis {...axis} width={40} />
            <Tooltip {...tip} /><Legend wrapperStyle={{ fontSize: 12 }} />
            <Area type="monotone" dataKey="revenue" name="Pendapatan" stroke="#6366f1" strokeWidth={2} fill="url(#rev)" />
            <Area type="monotone" dataKey="target" name="Target" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 4" fill="none" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

export function LeadSourceChart() {
  return (
    <Card title="Sumber Lead" className="h-full">
      <div className="h-72">
        <ResponsiveContainer>
          <PieChart>
            <Pie data={leadSources} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90} paddingAngle={2} stroke="none">
              {leadSources.map((_, i) => <Cell key={i} fill={palette[i]} />)}
            </Pie>
            <Tooltip {...tip} /><Legend wrapperStyle={{ fontSize: 12 }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

export function SalesFunnel() {
  const { deals } = useCrm()
  const funnel = stages.map(stage => ({ stage, count: deals.filter(d => d.stage === stage).length }))
  return (
    <Card title="Funnel Penjualan" className="h-full">
      <div className="h-64">
        <ResponsiveContainer>
          <BarChart data={funnel} layout="vertical" margin={{ left: 10 }}>
            <CartesianGrid stroke="var(--grid)" horizontal={false} />
            <XAxis type="number" {...axis} /><YAxis type="category" dataKey="stage" {...axis} width={80} />
            <Tooltip {...tip} cursor={{ fill: 'var(--grid)', opacity: 0.4 }} />
            <Bar dataKey="count" name="Jumlah" radius={[0, 6, 6, 0]}>{funnel.map((_, i) => <Cell key={i} fill={palette[0]} fillOpacity={1 - i * 0.15} />)}</Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

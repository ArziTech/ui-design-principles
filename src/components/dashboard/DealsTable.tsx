import { useMemo, useState } from 'react'
import { ArrowUpDown } from 'lucide-react'
import { Avatar, Badge, Card, stageTone } from '../ui'
import { DealForm } from '../forms/DealForm'
import { rupiah, type Deal } from '../../data/mock'
import { useCrm } from '../../store/crm'
import { useFlip } from '../../hooks/useFlip'

type Key = 'company' | 'value' | 'close' | 'prob'
const PAGE = 5

export function DealsTable({ pageSize = PAGE }: { pageSize?: number }) {
  const { deals, query } = useCrm()
  const [sort, setSort] = useState<{ key: Key; dir: 1 | -1 }>({ key: 'value', dir: -1 })
  const [page, setPage] = useState(0)
  const [edit, setEdit] = useState<Deal | null>(null)
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = q ? deals.filter(d => [d.company, d.name, d.owner].some(s => s.toLowerCase().includes(q))) : deals
    return [...list].sort((a, b) => (a[sort.key] > b[sort.key] ? 1 : -1) * sort.dir)
  }, [deals, query, sort])
  const pages = Math.max(1, Math.ceil(rows.length / pageSize))
  const cur = Math.min(page, pages - 1)
  const visible = rows.slice(cur * pageSize, cur * pageSize + pageSize)
  const flip = useFlip(visible.map(d => d.id).join())
  const th = (label: string, key: Key) => (
    <th className="px-3 py-2 font-medium">
      <button className="inline-flex items-center gap-1" onClick={() => setSort(s => ({ key, dir: s.key === key ? (-s.dir as 1 | -1) : -1 }))}>{label}<ArrowUpDown size={12} /></button>
    </th>
  )
  return (
    <Card title="Daftar Deal">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-xs text-slate-500 dark:text-zinc-400"><tr>{th('Perusahaan', 'company')}<th className="px-3 py-2 font-medium">Pemilik</th><th className="px-3 py-2 font-medium">Tahap</th>{th('Nilai', 'value')}{th('Probabilitas', 'prob')}{th('Tutup', 'close')}</tr></thead>
          <tbody>
            {visible.map(d => (
              <tr key={d.id} ref={flip(String(d.id))} onClick={() => setEdit(d)} className="cursor-pointer border-t border-slate-100 hover:bg-slate-50 dark:border-zinc-800 dark:hover:bg-zinc-800/50">
                <td className="px-3 py-3"><p className="font-medium">{d.company}</p><p className="text-xs text-slate-500">{d.name}</p></td>
                <td className="px-3 py-3"><span className="flex items-center gap-2"><Avatar name={d.owner} size={24} />{d.owner}</span></td>
                <td className="px-3 py-3"><Badge tone={stageTone[d.stage]}>{d.stage}</Badge></td>
                <td className="px-3 py-3 font-medium tabular-nums">{rupiah(d.value)}</td>
                <td className="px-3 py-3 tabular-nums">{d.prob}%</td>
                <td className="px-3 py-3 text-slate-500">{d.close}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={6} className="px-3 py-8 text-center text-slate-400">Tidak ada hasil</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
        <span>Halaman {cur + 1} dari {pages}</span>
        <div className="flex gap-2">
          <button disabled={cur === 0} onClick={() => setPage(cur - 1)} className="rounded border px-2 py-1 disabled:opacity-40 dark:border-zinc-700">Sebelumnya</button>
          <button disabled={cur >= pages - 1} onClick={() => setPage(cur + 1)} className="rounded border px-2 py-1 disabled:opacity-40 dark:border-zinc-700">Berikutnya</button>
        </div>
      </div>
      {edit && <DealForm deal={edit} onClose={() => setEdit(null)} />}
    </Card>
  )
}

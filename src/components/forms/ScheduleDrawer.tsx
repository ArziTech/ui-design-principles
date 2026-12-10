import { useState } from 'react'
import { Badge, Button, Drawer, Field, inputCls } from '../ui'
import { useCrm } from '../../store/crm'

const slots = [
  { id: 's1', day: 'Hari ini', time: '15:00', title: 'Hari ini · 15:00–15:30', desc: 'Slot terdekat · Tim siap sekarang', badge: 'Tercepat' },
  { id: 's2', day: 'Besok', time: '09:00', title: 'Besok · 09:00–09:30', desc: 'Pagi, klien biasanya lebih fokus' },
  { id: 's3', day: 'Besok', time: '13:00', title: 'Besok · 13:00–13:30', desc: 'Setelah makan siang' },
  { id: 's4', day: 'Lusa', time: '10:00', title: 'Lusa · 10:00–10:30', desc: 'Paling diminati · Permintaan tinggi' },
  { id: 's5', day: 'Jumat', time: '16:00', title: 'Jumat · 16:00–16:30', desc: 'Slot terakhir minggu ini' },
]

export function ScheduleDrawer({ onClose }: { onClose: () => void }) {
  const { deals, contacts, actions } = useCrm()
  const companies = [...new Set(deals.map(d => d.company))]
  const [company, setCompany] = useState(companies[0] ?? '')
  const [slot, setSlot] = useState(slots[0].id)

  const confirm = () => {
    const s = slots.find(x => x.id === slot)!
    const who = contacts.find(c => c.company === company)?.name ?? company
    actions.addMeeting({ title: `Meeting — ${company || 'Klien'}`, day: s.day, time: s.time, with: who || 'Tim' })
    onClose()
  }

  return (
    <Drawer open onClose={onClose} title="Pilih waktu meeting" description="Jadwalkan pertemuan dengan klien."
      footer={<><Button className="w-full !rounded-full" onClick={confirm}>Konfirmasi Jadwal</Button><Button variant="ghost" className="w-full !rounded-full" onClick={onClose}>Batal</Button></>}>
      <div className="mb-4"><Field label="Klien"><select className={inputCls} value={company} onChange={e => setCompany(e.target.value)}>{companies.map(c => <option key={c}>{c}</option>)}</select></Field></div>
      <div role="radiogroup" aria-label="Waktu meeting" className="space-y-3">
        {slots.map(s => (
          <button key={s.id} role="radio" aria-checked={slot === s.id} onClick={() => setSlot(s.id)}
            className={`press flex w-full items-start justify-between rounded-2xl border p-4 text-left transition-colors ${slot === s.id ? 'border-indigo-400 bg-indigo-50 dark:border-zinc-600 dark:bg-zinc-800' : 'border-slate-200 hover:bg-slate-50 dark:border-zinc-800 dark:hover:bg-zinc-800/50'}`}>
            <span><span className="flex items-center gap-2 font-medium">{s.title}{s.badge && <Badge tone="blue">{s.badge}</Badge>}</span><span className="mt-1 block text-sm text-slate-500 dark:text-zinc-400">{s.desc}</span></span>
            <span className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${slot === s.id ? 'border-2 border-indigo-500' : 'bg-slate-200 dark:bg-zinc-700'}`}>{slot === s.id && <span className="h-2 w-2 rounded-full bg-indigo-500" />}</span>
          </button>
        ))}
      </div>
    </Drawer>
  )
}

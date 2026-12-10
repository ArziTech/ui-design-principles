import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Avatar, Badge, Button, Card, PageHeader, inputCls } from '../components/ui'
import { ContactForm } from '../components/forms/ContactForm'
import { contactStatuses, type Contact, type ContactStatus } from '../data/mock'
import { useCrm } from '../store/crm'

const tone = { Lead: 'gray', Prospek: 'blue', Pelanggan: 'green', 'Tidak aktif': 'red' } as const

export default function ContactsPage() {
  const { contacts, query } = useCrm()
  const [status, setStatus] = useState<'Semua' | ContactStatus>('Semua')
  const [form, setForm] = useState<{ contact?: Contact } | null>(null)
  const q = query.trim().toLowerCase()
  const rows = contacts.filter(c => (status === 'Semua' || c.status === status) && (!q || [c.name, c.company, c.email].some(s => s.toLowerCase().includes(q))))

  return (
    <>
      <PageHeader title="Kontak" subtitle={`${contacts.length} kontak tersimpan`}>
        <select aria-label="Filter status" value={status} onChange={e => setStatus(e.target.value as typeof status)} className={`${inputCls} !w-auto`}>
          <option>Semua</option>{contactStatuses.map(s => <option key={s}>{s}</option>)}
        </select>
        <Button onClick={() => setForm({})}><Plus size={16} />Kontak baru</Button>
      </PageHeader>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs text-slate-500 dark:text-zinc-400"><tr>{['Nama', 'Perusahaan', 'Email', 'Telepon', 'Status'].map(h => <th key={h} className="px-3 py-2 font-medium">{h}</th>)}</tr></thead>
            <tbody>
              {rows.map(c => (
                <tr key={c.id} onClick={() => setForm({ contact: c })} className="cursor-pointer border-t border-slate-100 hover:bg-slate-50 dark:border-zinc-800 dark:hover:bg-zinc-800/50">
                  <td className="px-3 py-3"><span className="flex items-center gap-2 font-medium"><Avatar name={c.name} size={28} />{c.name}</span></td>
                  <td className="px-3 py-3">{c.company}</td><td className="px-3 py-3 text-slate-500">{c.email}</td><td className="px-3 py-3 text-slate-500">{c.phone}</td>
                  <td className="px-3 py-3"><Badge tone={tone[c.status]}>{c.status}</Badge></td>
                </tr>
              ))}
              {rows.length === 0 && <tr><td colSpan={5} className="px-3 py-10 text-center text-slate-400">Tidak ada kontak yang cocok</td></tr>}
            </tbody>
          </table>
        </div>
      </Card>
      {form && <ContactForm contact={form.contact} onClose={() => setForm(null)} />}
    </>
  )
}

import { useState, type FormEvent } from 'react'
import { Badge, Button, Field, Modal, inputCls, stageTone } from '../ui'
import { contactStatuses, rupiah, type Contact, type ContactStatus } from '../../data/mock'
import { useCrm } from '../../store/crm'

export function ContactForm({ contact, onClose }: { contact?: Contact; onClose: () => void }) {
  const { actions, deals } = useCrm()
  const [f, setF] = useState({ name: contact?.name ?? '', company: contact?.company ?? '', email: contact?.email ?? '', phone: contact?.phone ?? '', status: contact?.status ?? ('Lead' as ContactStatus) })
  const [tried, setTried] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF(p => ({ ...p, [k]: v }))
  const errName = !f.name.trim() ? 'Nama wajib diisi' : ''
  const errMail = f.email && !/^\S+@\S+\.\S+$/.test(f.email) ? 'Format email tidak valid' : ''
  const related = contact ? deals.filter(d => d.company === contact.company) : []

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTried(true)
    if (errName || errMail) return
    actions.saveContact({ id: contact?.id, ...f, name: f.name.trim() })
    onClose()
  }

  return (
    <Modal open onClose={onClose} title={contact ? 'Detail Kontak' : 'Kontak Baru'}>
      <form onSubmit={submit} className="space-y-3">
        <Field label="Nama" error={tried ? errName : ''}><input className={inputCls} value={f.name} onChange={e => set('name', e.target.value)} autoFocus /></Field>
        <Field label="Perusahaan"><input className={inputCls} value={f.company} onChange={e => set('company', e.target.value)} /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Email" error={tried ? errMail : ''}><input className={inputCls} value={f.email} onChange={e => set('email', e.target.value)} /></Field>
          <Field label="Telepon"><input className={inputCls} value={f.phone} onChange={e => set('phone', e.target.value)} /></Field>
        </div>
        <Field label="Status"><select className={inputCls} value={f.status} onChange={e => set('status', e.target.value as ContactStatus)}>{contactStatuses.map(s => <option key={s}>{s}</option>)}</select></Field>
        {contact && (
          <div>
            <p className="mb-1 text-sm font-medium">Deal terkait</p>
            {related.length === 0 ? <p className="text-xs text-slate-500">Belum ada deal untuk perusahaan ini.</p> : (
              <ul className="space-y-1 text-sm">{related.map(d => <li key={d.id} className="flex items-center justify-between"><span>{d.name}</span><span className="flex items-center gap-2"><Badge tone={stageTone[d.stage]}>{d.stage}</Badge>{rupiah(d.value)}</span></li>)}</ul>
            )}
          </div>
        )}
        <div className="flex items-center justify-between pt-2">
          {contact ? (confirm
            ? <span className="flex items-center gap-2 text-sm">Yakin?<Button variant="danger" onClick={() => { actions.deleteContact(contact.id); onClose() }}>Ya, hapus</Button><Button variant="ghost" onClick={() => setConfirm(false)}>Batal</Button></span>
            : <Button variant="ghost" className="text-rose-600" onClick={() => setConfirm(true)}>Hapus</Button>) : <span />}
          <span className="flex gap-2"><Button variant="ghost" onClick={onClose}>Batal</Button><Button type="submit">Simpan</Button></span>
        </div>
      </form>
    </Modal>
  )
}

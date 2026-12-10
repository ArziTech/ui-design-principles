import { useState, type FormEvent } from 'react'
import { Button, Field, Modal, inputCls } from '../ui'
import { owners, stages, type Deal, type Stage } from '../../data/mock'
import { useCrm } from '../../store/crm'

export function DealForm({ deal, defaultStage = 'Lead', onClose }: { deal?: Deal; defaultStage?: Stage; onClose: () => void }) {
  const { actions } = useCrm()
  const [f, setF] = useState({
    company: deal?.company ?? '', name: deal?.name ?? '', owner: deal?.owner ?? owners[0], value: String(deal?.value ?? ''),
    stage: deal?.stage ?? defaultStage, close: deal?.close ?? new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10), notes: deal?.notes ?? '',
  })
  const [tried, setTried] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF(p => ({ ...p, [k]: v }))
  const errCompany = !f.company.trim() ? 'Perusahaan wajib diisi' : ''
  const errValue = !(Number(f.value) > 0) ? 'Nilai harus lebih dari 0' : ''

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTried(true)
    if (errCompany || errValue) return
    actions.saveDeal({ id: deal?.id, company: f.company.trim(), name: f.name.trim() || 'Deal baru', owner: f.owner, value: Number(f.value), stage: f.stage, close: f.close, notes: f.notes })
    onClose()
  }

  return (
    <Modal open onClose={onClose} title={deal ? 'Ubah Deal' : 'Deal Baru'}>
      <form onSubmit={submit} className="space-y-3">
        <Field label="Perusahaan" error={tried ? errCompany : ''}><input className={inputCls} value={f.company} onChange={e => set('company', e.target.value)} autoFocus /></Field>
        <Field label="Nama deal"><input className={inputCls} value={f.name} onChange={e => set('name', e.target.value)} /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Nilai (Rp)" error={tried ? errValue : ''}><input type="number" min={0} className={inputCls} value={f.value} onChange={e => set('value', e.target.value)} /></Field>
          <Field label="Tahap"><select className={inputCls} value={f.stage} onChange={e => set('stage', e.target.value as Stage)}>{stages.map(s => <option key={s}>{s}</option>)}</select></Field>
          <Field label="Pemilik"><select className={inputCls} value={f.owner} onChange={e => set('owner', e.target.value)}>{owners.map(o => <option key={o}>{o}</option>)}</select></Field>
          <Field label="Target tutup"><input type="date" className={inputCls} value={f.close} onChange={e => set('close', e.target.value)} /></Field>
        </div>
        <Field label="Catatan"><textarea rows={3} className={inputCls} value={f.notes} onChange={e => set('notes', e.target.value)} /></Field>
        <div className="flex items-center justify-between pt-2">
          {deal ? (confirm
            ? <span className="flex items-center gap-2 text-sm">Yakin?<Button variant="danger" onClick={() => { actions.deleteDeal(deal.id); onClose() }}>Ya, hapus</Button><Button variant="ghost" onClick={() => setConfirm(false)}>Batal</Button></span>
            : <Button variant="ghost" className="text-rose-600" onClick={() => setConfirm(true)}>Hapus</Button>) : <span />}
          <span className="flex gap-2"><Button variant="ghost" onClick={onClose}>Batal</Button><Button type="submit">Simpan</Button></span>
        </div>
      </form>
    </Modal>
  )
}

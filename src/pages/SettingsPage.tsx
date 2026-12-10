import { useState, type FormEvent } from 'react'
import { Button, Card, Field, PageHeader, Toggle, inputCls } from '../components/ui'
import { useCrm } from '../store/crm'

export default function SettingsPage() {
  const { settings, dark, toggleTheme, actions } = useCrm()
  const [name, setName] = useState(settings.name)
  const [email, setEmail] = useState(settings.email)
  const [tried, setTried] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const errName = !name.trim() ? 'Nama wajib diisi' : ''
  const errMail = !/^\S+@\S+\.\S+$/.test(email) ? 'Format email tidak valid' : ''

  const save = (e: FormEvent) => {
    e.preventDefault()
    setTried(true)
    if (errName || errMail) return
    actions.updateSettings({ name: name.trim(), email })
    actions.toast('Profil disimpan')
  }
  const row = (label: string, desc: string, v: boolean, on: (v: boolean) => void) => (
    <div className="flex items-center justify-between gap-4"><div><p className="text-sm font-medium">{label}</p><p className="text-xs text-slate-500">{desc}</p></div><Toggle label={label} checked={v} onChange={on} /></div>
  )

  return (
    <>
      <PageHeader title="Pengaturan" subtitle="Profil, tampilan, dan notifikasi." />
      <div className="grid max-w-3xl gap-4">
        <Card title="Profil">
          <form onSubmit={save} className="space-y-3">
            <Field label="Nama" error={tried ? errName : ''}><input className={inputCls} value={name} onChange={e => setName(e.target.value)} /></Field>
            <Field label="Email" error={tried ? errMail : ''}><input className={inputCls} value={email} onChange={e => setEmail(e.target.value)} /></Field>
            <Button type="submit">Simpan profil</Button>
          </form>
        </Card>
        <Card title="Tampilan">{row('Mode gelap', 'Gunakan tema gelap di seluruh aplikasi.', dark, toggleTheme)}</Card>
        <Card title="Notifikasi"><div className="space-y-4">
          {row('Notifikasi di aplikasi', 'Tampilkan pemberitahuan di ikon lonceng.', settings.notifyApp, v => actions.updateSettings({ notifyApp: v }))}
          {row('Email', 'Kirim ringkasan aktivitas ke email.', settings.notifyEmail, v => actions.updateSettings({ notifyEmail: v }))}
          {row('Ringkasan mingguan', 'Laporan pipeline setiap Senin.', settings.notifyDigest, v => actions.updateSettings({ notifyDigest: v }))}
        </div></Card>
        <Card title="Data">
          <p className="mb-3 text-sm text-slate-500">Semua perubahan tersimpan di browser ini. Kembalikan ke data contoh awal kapan saja.</p>
          {confirm
            ? <span className="flex items-center gap-2 text-sm">Semua perubahan akan hilang. Lanjut?<Button variant="danger" onClick={() => { actions.resetData(); setConfirm(false); setName('Gunawan Admin'); setEmail('admin@klienkita.id') }}>Ya, reset</Button><Button variant="ghost" onClick={() => setConfirm(false)}>Batal</Button></span>
            : <Button variant="ghost" onClick={() => setConfirm(true)}>Reset data contoh</Button>}
        </Card>
      </div>
    </>
  )
}

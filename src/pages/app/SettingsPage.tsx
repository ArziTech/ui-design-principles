import { useState } from 'react'
import { useTheme } from 'next-themes'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { useApp } from '@/store/app'
import { PageHeader } from '@/components/app/shared'

function Row({ id, title, desc, checked, onChange }: { id: string; title: string; desc: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div><Label htmlFor={id} className="text-sm font-medium">{title}</Label><p className="text-sm text-muted-foreground">{desc}</p></div>
      <Switch id={id} checked={checked} onCheckedChange={onChange} />
    </div>
  )
}

export default function SettingsPage() {
  const { settings, actions } = useApp()
  const { resolvedTheme, setTheme } = useTheme()
  const [name, setName] = useState(settings.name)
  const [email, setEmail] = useState(settings.email)
  const [tried, setTried] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const errName = name.trim() ? '' : 'Nama wajib diisi.'
  const errMail = /^\S+@\S+\.\S+$/.test(email) ? '' : 'Format email tidak valid.'

  return (
    <>
      <PageHeader title="Pengaturan" description="Profil, notifikasi, tampilan, dan data." />
      <div className="grid max-w-3xl gap-4">
        <Card>
          <CardHeader><CardTitle>Profil</CardTitle><CardDescription>Nama dan email yang terlihat oleh tim.</CardDescription></CardHeader>
          <CardContent>
            <form className="grid gap-4" onSubmit={e => { e.preventDefault(); setTried(true); if (errName || errMail) return; actions.updateSettings({ name: name.trim(), email }); toast.success('Profil disimpan') }}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2"><Label htmlFor="s-name">Nama</Label><Input id="s-name" value={name} onChange={e => setName(e.target.value)} aria-invalid={tried && !!errName} />{tried && errName && <p className="text-xs text-destructive">{errName}</p>}</div>
                <div className="grid gap-2"><Label htmlFor="s-mail">Email</Label><Input id="s-mail" value={email} onChange={e => setEmail(e.target.value)} aria-invalid={tried && !!errMail} />{tried && errMail && <p className="text-xs text-destructive">{errMail}</p>}</div>
              </div>
              <div><Button type="submit">Simpan profil</Button></div>
            </form>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Tampilan</CardTitle></CardHeader>
          <CardContent><Row id="s-dark" title="Mode gelap" desc="Gunakan tema gelap di seluruh aplikasi." checked={resolvedTheme === 'dark'} onChange={v => setTheme(v ? 'dark' : 'light')} /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Notifikasi</CardTitle></CardHeader>
          <CardContent className="grid gap-5">
            <Row id="n-app" title="Notifikasi di aplikasi" desc="Tampilkan pemberitahuan di ikon lonceng." checked={settings.notifyApp} onChange={v => actions.updateSettings({ notifyApp: v })} />
            <Row id="n-mail" title="Email" desc="Kirim ringkasan aktivitas ke email." checked={settings.notifyEmail} onChange={v => actions.updateSettings({ notifyEmail: v })} />
            <Row id="n-digest" title="Ringkasan mingguan" desc="Laporan sprint setiap Senin pagi." checked={settings.notifyDigest} onChange={v => actions.updateSettings({ notifyDigest: v })} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Data</CardTitle></CardHeader>
          <CardContent>
            {/* Confirmed danger-zone pattern: see references/background-patterns.md */}
            <div className="relative overflow-hidden rounded-lg border border-destructive/30 p-4">
              <div aria-hidden className="pattern pattern-diagonal pattern-fade-end [--pat-line:var(--pat-danger)] [--pat-size:8px]" />
              <div className="relative flex flex-wrap items-center justify-between gap-4">
                <div className="min-w-48 flex-1">
                  <h3 className="text-sm font-semibold">Reset data</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{confirm ? 'Semua perubahan akan hilang. Lanjut?' : 'Semua perubahan tersimpan di browser ini. Kembalikan ke data contoh awal kapan saja.'}</p>
                </div>
                <div className="flex items-center gap-2">
                  {confirm && <Button variant="outline" onClick={() => setConfirm(false)}>Batal</Button>}
                  <Button variant="destructive" onClick={() => { if (!confirm) return setConfirm(true); actions.resetData(); setConfirm(false); setName('Aulia Rahma'); setEmail('aulia@rangka.id') }}>{confirm ? 'Ya, reset' : 'Reset data contoh'}</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}

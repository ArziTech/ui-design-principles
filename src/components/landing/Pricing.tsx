import { useState } from 'react'
import { Link } from 'react-router'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useTween } from '@/hooks/useTween'
import { cn } from '@/lib/utils'
import { Container, SectionHeading } from './Section'

const plans = [
  { id: 'gratis', name: 'Gratis', price: 0, blurb: 'Untuk tim kecil yang baru mulai.', cta: 'Mulai gratis', features: ['3 proyek aktif', 'Sampai 5 anggota', 'Papan dan tugas'] },
  { id: 'tim', name: 'Tim', price: 45000, blurb: 'Untuk tim yang rilis setiap sprint.', cta: 'Coba 14 hari', featured: true, features: ['Proyek tak terbatas', 'Laporan sprint dan beban kerja', 'Integrasi Slack, GitHub, Figma', 'Riwayat aktivitas 1 tahun'] },
  { id: 'perusahaan', name: 'Perusahaan', price: null, blurb: 'Untuk organisasi dengan kebutuhan khusus.', cta: 'Hubungi kami', features: ['SSO dan audit log', 'Kontrol akses per proyek', 'Dukungan prioritas'] },
]

function Price({ amount }: { amount: number | null }) {
  const n = useTween(amount ?? 0, 400)
  if (amount === null) return <span className="text-3xl font-semibold tracking-tight">Kustom</span>
  return (
    <span className="flex items-baseline gap-1">
      <span className="text-3xl font-semibold tracking-tight tabular-nums">Rp {Math.round(n).toLocaleString('id-ID')}</span>
      <span className="text-sm text-muted-foreground">{amount === 0 ? '' : '/pengguna/bulan'}</span>
    </span>
  )
}

export function Pricing() {
  const [cycle, setCycle] = useState('bulanan')
  return (
    <section id="harga" className="scroll-mt-20 border-y bg-card/50 py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Harga" title="Bayar saat tim Anda tumbuh">Mulai gratis, naik paket kapan saja. Tagihan tahunan lebih hemat 20%.</SectionHeading>
          <Tabs value={cycle} onValueChange={v => setCycle(String(v))}>
            <TabsList><TabsTrigger value="bulanan" className="px-4">Bulanan</TabsTrigger><TabsTrigger value="tahunan" className="px-4">Tahunan</TabsTrigger></TabsList>
          </Tabs>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {plans.map(p => (
            <article key={p.id} className={cn('flex flex-col rounded-2xl border bg-card p-6', p.featured && 'border-primary ring-1 ring-primary')}>
              <h3 className="font-semibold">{p.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.blurb}</p>
              <div className="mt-6"><Price amount={p.price === null ? null : cycle === 'tahunan' ? Math.round(p.price * 0.8) : p.price} /></div>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {p.features.map(f => <li key={f} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-brand" /><span>{f}</span></li>)}
              </ul>
              <Button className="mt-8" variant={p.featured ? 'default' : 'outline'} render={<Link to="/app" />} nativeButton={false}>{p.cta}</Button>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

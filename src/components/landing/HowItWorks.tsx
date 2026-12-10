import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Container, SectionHeading } from './Section'

const steps = [
  { id: 'rencana', label: 'Rencanakan', title: 'Mulai dari tujuan, pecah jadi tugas', text: 'Buat proyek, tentukan tenggat, lalu pecah pekerjaan menjadi tugas kecil dengan penanggung jawab yang jelas.', items: [['Tentukan target sprint', 'Tinggi'], ['Pecah fitur jadi tugas', 'Sedang'], ['Tetapkan penanggung jawab', 'Sedang']] },
  { id: 'kerja', label: 'Kerjakan', title: 'Satu papan, semua orang sepaham', text: 'Geser kartu saat status berubah. Tim melihat apa yang sedang jalan tanpa perlu bertanya di obrolan.', items: [['Alur onboarding', 'Dikerjakan'], ['Bottom navigation', 'Dikerjakan'], ['Audit kontras warna', 'Ditinjau']] },
  { id: 'rilis', label: 'Rilis', title: 'Tutup sprint dengan data, bukan perasaan', text: 'Burndown dan kecepatan terisi otomatis. Retrospektif jadi percakapan tentang hasil, bukan tentang mengumpulkan angka.', items: [['Kecepatan sprint 14', '42 poin'], ['Tugas selesai', '31 dari 38'], ['Rilis terjadwal', 'Jumat']] },
]

export function HowItWorks() {
  const [step, setStep] = useState('rencana')
  return (
    <section id="cara-kerja" className="scroll-mt-20 border-y bg-card/50 py-24">
      <Container>
        <SectionHeading eyebrow="Cara kerja" title="Tiga langkah dari rencana sampai rilis" />
        <Tabs value={step} onValueChange={v => setStep(String(v))} className="mt-10">
          <TabsList><>{steps.map(s => <TabsTrigger key={s.id} value={s.id} className="px-5">{s.label}</TabsTrigger>)}</></TabsList>
          {steps.map(s => (
            <TabsContent key={s.id} value={s.id} className="mt-6 grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight text-balance">{s.title}</h3>
                <p className="mt-3 text-muted-foreground text-pretty">{s.text}</p>
              </div>
              <ul className="space-y-2 rounded-2xl border bg-background p-4">
                {s.items.map(([a, b]) => (
                  <li key={a} className="flex items-center justify-between gap-4 rounded-lg bg-muted/50 px-4 py-3 text-sm">
                    <span className="font-medium">{a}</span><Badge variant="secondary">{b}</Badge>
                  </li>
                ))}
              </ul>
            </TabsContent>
          ))}
        </Tabs>
      </Container>
    </section>
  )
}

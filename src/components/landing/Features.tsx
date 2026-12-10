import { Check, Undo2 } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Container, SectionHeading } from './Section'
import { MiniBoard } from './MiniBoard'
import { cn } from '@/lib/utils'

function Card({ title, children, className, body }: { title: string; children: string; className?: string; body: React.ReactNode }) {
  return (
    <article className={cn('flex flex-col rounded-2xl border bg-card p-6', className)}>
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground text-pretty">{children}</p>
      <div className="mt-6 flex-1 rounded-xl bg-muted/40 p-3">{body}</div>
    </article>
  )
}

function Burndown() {
  const ideal = '0,8 40,28 80,48 120,68 160,88 200,108'
  const real = '0,8 40,22 80,44 120,62 160,80'
  return (
    <svg viewBox="0 0 200 116" role="img" aria-label="Grafik burndown: sisa pekerjaan mengikuti garis ideal" className="h-32 w-full">
      {[28, 48, 68, 88].map(y => <line key={y} x1="0" x2="200" y1={y} y2={y} className="stroke-border" strokeDasharray="2 4" />)}
      <polyline points={ideal} fill="none" className="stroke-muted-foreground/60" strokeWidth="1.5" strokeDasharray="4 4" />
      <polyline points={real} fill="none" className="stroke-primary" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="160" cy="80" r="4" className="fill-primary" />
    </svg>
  )
}

export function Features() {
  return (
    <section id="fitur" className="scroll-mt-20 py-24">
      <Container>
        <SectionHeading eyebrow="Fitur" title="Alat yang terasa seperti bagian dari cara kerja tim">
          Setiap interaksi dirancang untuk cepat dan bisa dibatalkan, jadi tim berani bergerak.
        </SectionHeading>
        <div className="mt-12 grid gap-4 md:grid-cols-6">
          <Card className="md:col-span-4" title="Papan yang mengikuti cara tim bekerja" body={<MiniBoard empty />}>
            Seret kartu antar tahap dan kartu lain bergeser memberi ruang. Urutan tersimpan, dan ada pilihan non-seret untuk keyboard.
          </Card>
          <Card className="md:col-span-2" title="Hapus tanpa takut" body={
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 rounded-lg border bg-card p-2"><Check className="size-4 text-success" /><span className="line-through text-muted-foreground">Salinan halaman kosong</span></div>
              <div className="flex items-center justify-between gap-2 rounded-lg bg-popover p-2 text-xs shadow-raised ring-1 ring-foreground/10">
                <span>Tugas dihapus</span>
                <span className="inline-flex items-center gap-1 font-medium text-brand"><Undo2 className="size-3.5" />Urungkan</span>
              </div>
            </div>
          }>
            Tugas yang terhapus bisa dikembalikan ke posisi semula selama beberapa detik.
          </Card>
          <Card className="md:col-span-3" title="Laporan tanpa menunggu rapat" body={<Burndown />}>
            Burndown dan kecepatan sprint terhitung otomatis dari papan, tanpa spreadsheet.
          </Card>
          <Card className="md:col-span-3" title="Beban kerja terlihat jelas" body={
            <ul className="space-y-3">
              {[{ n: 'BP', v: 92 }, { n: 'DA', v: 85 }, { n: 'CL', v: 64 }].map(m => (
                <li key={m.n} className="flex items-center gap-3">
                  <Avatar className="size-6"><AvatarFallback className="text-[0.625rem]">{m.n}</AvatarFallback></Avatar>
                  <Progress value={m.v} className="flex-1" />
                  <span className="w-10 text-right text-xs tabular-nums text-muted-foreground">{m.v}%</span>
                </li>
              ))}
            </ul>
          }>
            Lihat siapa yang kewalahan sebelum tenggat terlewat, lalu seimbangkan dalam satu tarikan.
          </Card>
        </div>
      </Container>
    </section>
  )
}

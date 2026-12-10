import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Container } from './Section'
import { MiniBoard } from './MiniBoard'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* grid cells (24px) match the container padding, so lines land on content edges */}
      <Container className="relative">
        <div aria-hidden className="pattern pattern-grid pattern-hole bottom-auto h-[640px] [--pat-x:24px] [--pat-y:0px]" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center pt-16 pb-12 text-center md:pt-24 md:pb-16">
          <p className="rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">Manajemen proyek untuk tim produk</p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">Rencanakan, kerjakan, rilis. Tanpa kehilangan jejak.</h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground text-pretty">Rangka menyatukan papan kerja, tugas, dan laporan sprint dalam satu tempat yang cepat dan tenang, supaya tim fokus mengirim, bukan mengurus alat.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" render={<Link to="/app" />} nativeButton={false}>Mulai gratis <ArrowRight /></Button>
            <Button size="lg" variant="outline" render={<a href="#fitur" />} nativeButton={false}>Lihat fitur</Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Gratis untuk 5 anggota. Tanpa kartu kredit.</p>
        </div>

        {/* outer radius 16, padding 8 -> inner radius 8 */}
        <div className="relative mx-auto max-w-4xl rounded-2xl bg-muted/50 p-2 shadow-raised ring-1 ring-foreground/10 [mask-image:linear-gradient(to_bottom,#000_72%,transparent)]">
          <div className="rounded-lg border bg-card">
            <div className="flex h-10 items-center gap-2 border-b px-4 text-xs text-muted-foreground">
              <span>Redesain aplikasi mobile</span><span aria-hidden>/</span><span className="font-medium text-foreground">Papan</span>
            </div>
            <div className="p-4 pb-16"><MiniBoard empty /></div>
          </div>
        </div>
      </Container>
    </section>
  )
}

import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { brand } from '@/lib/brand'
import { Container } from './Section'
import { Logo } from './Logo'

export function CtaBand() {
  return (
    <section className="pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border bg-card px-8 py-16 text-center">
          <div aria-hidden className="pattern pattern-dots pattern-fade-ellipse [--pat-size:16px]" />
          <div className="relative mx-auto max-w-xl">
            <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">Siap merapikan cara tim Anda bekerja?</h2>
            <p className="mt-4 text-muted-foreground text-pretty">Buat proyek pertama dalam beberapa menit. Tidak perlu kartu kredit.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button size="lg" render={<Link to="/app" />} nativeButton={false}>Mulai gratis</Button>
              <Button size="lg" variant="outline" render={<a href="#harga" />} nativeButton={false}>Lihat harga</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

const cols = [
  { title: 'Produk', links: ['Papan', 'Tugas', 'Laporan', 'Integrasi'] },
  { title: 'Perusahaan', links: ['Tentang', 'Karier', 'Kontak'] },
  { title: 'Sumber daya', links: ['Panduan', 'Changelog', 'Status'] },
]

export function Footer() {
  return (
    <footer className="border-t">
      <Container className="grid gap-12 py-16 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted-foreground text-pretty">{brand.tagline}</p>
        </div>
        {cols.map(c => (
          <nav key={c.title} aria-label={c.title}>
            <h3 className="text-sm font-semibold">{c.title}</h3>
            <ul className="mt-4 space-y-1">
              {c.links.map(l => <li key={l}><a href="#fitur" className="-mx-2 inline-flex h-8 items-center rounded px-2 text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">{l}</a></li>)}
            </ul>
          </nav>
        ))}
      </Container>
      <Container className="border-t py-6 text-sm text-muted-foreground">© 2026 {brand.name}. Contoh antarmuka tanpa backend.</Container>
    </footer>
  )
}

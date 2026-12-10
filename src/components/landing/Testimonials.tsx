import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Container, SectionHeading } from './Section'

const quotes = [
  { q: 'Sprint review dulu butuh dua jam menyiapkan data. Sekarang cukup membuka laporan.', n: 'Maya Kusuma', r: 'Head of Product, Lintas Digital' },
  { q: 'Papannya cepat dan tidak berisik. Tim saya berhenti membuka spreadsheet kedua.', n: 'Rendra Alamsyah', r: 'Engineering Manager, Tanahku' },
  { q: 'Fitur urungkan terdengar kecil, tapi menghilangkan rasa takut menghapus tugas.', n: 'Sinta Maharani', r: 'Project Lead, Studio Kawan' },
]

export function Testimonials() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading eyebrow="Cerita pengguna" title="Dipakai tim yang ingin bergerak lebih tenang" />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {quotes.map(x => (
            <figure key={x.n} className="flex flex-col justify-between rounded-2xl border bg-card p-6">
              <blockquote className="text-pretty">“{x.q}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <Avatar><AvatarFallback>{x.n.split(' ').map(w => w[0]).join('')}</AvatarFallback></Avatar>
                <span className="text-sm"><span className="block font-medium">{x.n}</span><span className="text-muted-foreground">{x.r}</span></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  )
}

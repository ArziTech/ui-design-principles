import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Container, SectionHeading } from './Section'

const faqs = [
  ['Apakah data saya aman?', 'Data tersimpan terenkripsi dan akses diatur per proyek. Paket Perusahaan menambahkan SSO dan audit log.'],
  ['Bisakah saya mengimpor dari alat lain?', 'Ya. Impor CSV untuk tugas dan proyek tersedia di semua paket, dengan pemetaan kolom otomatis.'],
  ['Apa bedanya dengan spreadsheet?', 'Papan, tenggat, dan laporan saling terhubung. Mengubah status satu kartu langsung memperbarui burndown dan beban kerja.'],
  ['Bagaimana jika saya salah menghapus sesuatu?', 'Tugas dan proyek yang dihapus bisa diurungkan dari notifikasi selama beberapa detik, lengkap dengan posisi semula.'],
  ['Apakah ada aplikasi seluler?', 'Antarmuka web sepenuhnya responsif, dan aplikasi seluler sedang dalam pengembangan.'],
]

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 py-24">
      <Container className="grid gap-12 md:grid-cols-[1fr_2fr]">
        <SectionHeading eyebrow="Pertanyaan" title="Hal yang sering ditanyakan" />
        <Accordion>
          {faqs.map(([q, a]) => (
            <AccordionItem key={q} value={q}>
              <AccordionTrigger>{q}</AccordionTrigger>
              <AccordionContent>{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  )
}

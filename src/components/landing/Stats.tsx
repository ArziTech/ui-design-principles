import { useTween } from '@/hooks/useTween'
import { useInView } from '@/hooks/useInView'
import { Container } from './Section'

const stats = [
  { value: 1200, suffix: '+', label: 'tim memakai Rangka tiap minggu' },
  { value: 38, suffix: '%', label: 'rilis lebih cepat dalam tiga bulan' },
  { value: 4.8, suffix: '/5', label: 'nilai kepuasan pengguna', decimals: 1 },
  { value: 12, suffix: ' menit', label: 'rata-rata waktu pengaturan awal' },
]

function Stat({ value, suffix, label, decimals = 0, run }: (typeof stats)[number] & { run: boolean }) {
  const n = useTween(run ? value : 0, 900)
  const text = n.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
  return (
    <div>
      <p className="text-3xl font-semibold tracking-tight tabular-nums">{text}{suffix}</p>
      <p className="mt-1 text-sm text-muted-foreground text-pretty">{label}</p>
    </div>
  )
}

export function Stats() {
  const { ref, seen } = useInView<HTMLDivElement>()
  return (
    <section className="border-y bg-card/50">
      <Container>
        <div ref={ref} className="grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
          {stats.map(s => <Stat key={s.label} {...s} run={seen} />)}
        </div>
      </Container>
    </section>
  )
}

export type Stage = 'Lead' | 'Kontak' | 'Proposal' | 'Negosiasi' | 'Menang'
export const stages: Stage[] = ['Lead', 'Kontak', 'Proposal', 'Negosiasi', 'Menang']
export const stageProb: Record<Stage, number> = { Lead: 10, Kontak: 30, Proposal: 55, Negosiasi: 75, Menang: 100 }

export interface Deal { id: number; name: string; company: string; owner: string; value: number; stage: Stage; close: string; prob: number; notes: string }

export const owners = ['Rina Putri', 'Budi Santoso', 'Sari Dewi', 'Andi Pratama', 'Maya Lestari']
const companies = ['Nusantara Tech', 'Kopi Senja', 'Garuda Logistik', 'Bali Resort', 'Mitra Digital', 'Cahaya Retail', 'Samudra Foods', 'Prima Medika', 'Surya Energi', 'Batik Kita', 'Langit Studio', 'Tirta Water']
const kinds = ['Lisensi tahunan', 'Implementasi', 'Kontrak layanan', 'Upgrade paket', 'Pilot project', 'Perpanjangan']

export const deals: Deal[] = companies.map((c, i) => ({
  id: 1000 + i,
  name: kinds[i % kinds.length],
  company: c,
  owner: owners[i % owners.length],
  value: (((i * 37) % 90) + 15) * 1_000_000,
  stage: stages[(i * 3) % stages.length],
  close: `2026-${String(((i * 2) % 12) + 1).padStart(2, '0')}-${String(((i * 5) % 27) + 1).padStart(2, '0')}`,
  prob: [10, 30, 55, 75, 100][(i * 3) % 5],
  notes: '',
}))

export const revenue = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'].map((m, i) => ({
  month: m,
  revenue: [320, 360, 410, 390, 460, 520, 495, 560, 610, 590, 670, 720][i],
  target: [350, 370, 400, 430, 460, 490, 520, 550, 580, 610, 640, 680][i],
}))

export const leadSources = [
  { name: 'Website', value: 340 }, { name: 'Referral', value: 220 }, { name: 'Media Sosial', value: 180 },
  { name: 'Event', value: 110 }, { name: 'Cold Outreach', value: 90 },
]

export const funnel = [
  { stage: 'Lead', count: 1240 }, { stage: 'Kontak', count: 860 }, { stage: 'Proposal', count: 480 },
  { stage: 'Negosiasi', count: 270 }, { stage: 'Menang', count: 150 },
]

export const kpis = [
  { label: 'Total Pendapatan', value: 'Rp 6,1 M', delta: 12.4, spark: [30, 34, 33, 40, 44, 42, 50, 58] },
  { label: 'Deal Aktif', value: '148', delta: 5.2, spark: [20, 22, 21, 25, 24, 28, 27, 30] },
  { label: 'Lead Baru', value: '1.240', delta: -3.1, spark: [50, 48, 52, 47, 49, 45, 46, 44] },
  { label: 'Win Rate', value: '31,6%', delta: 2.8, spark: [26, 27, 27, 29, 28, 30, 31, 32] },
]

export const activities = [
  { id: 1, type: 'call', who: 'Rina Putri', text: 'menelepon Nusantara Tech tentang renewal', time: '10 mnt lalu' },
  { id: 2, type: 'mail', who: 'Budi Santoso', text: 'mengirim proposal ke Kopi Senja', time: '1 jam lalu' },
  { id: 3, type: 'won', who: 'Sari Dewi', text: 'memenangkan deal Garuda Logistik (Rp 85 jt)', time: '3 jam lalu' },
  { id: 4, type: 'meet', who: 'Andi Pratama', text: 'menjadwalkan demo dengan Bali Resort', time: 'Kemarin' },
  { id: 5, type: 'mail', who: 'Maya Lestari', text: 'membalas pertanyaan harga Mitra Digital', time: 'Kemarin' },
] as const

export interface Task { id: number; title: string; due: string; prio: 'Tinggi' | 'Sedang' | 'Rendah'; done: boolean }
export const tasks: Task[] = [
  { id: 1, title: 'Follow up proposal Kopi Senja', due: 'Hari ini', prio: 'Tinggi', done: false },
  { id: 2, title: 'Siapkan demo untuk Bali Resort', due: 'Besok', prio: 'Sedang', done: false },
  { id: 3, title: 'Update data kontak Cahaya Retail', due: 'Rab', prio: 'Rendah', done: true },
  { id: 4, title: 'Kirim kontrak ke Garuda Logistik', due: 'Kam', prio: 'Tinggi', done: false },
  { id: 5, title: 'Review pipeline mingguan', due: 'Jum', prio: 'Sedang', done: false },
]

export const leaderboard = [
  { name: 'Sari Dewi', won: 1.42, target: 1.5 }, { name: 'Rina Putri', won: 1.31, target: 1.5 },
  { name: 'Budi Santoso', won: 1.05, target: 1.4 }, { name: 'Andi Pratama', won: 0.88, target: 1.2 },
  { name: 'Maya Lestari', won: 0.64, target: 1.0 },
]

export interface Meeting { id: number; title: string; day: string; time: string; with: string }
export const meetings: Meeting[] = [
  { id: 1, title: 'Demo produk — Bali Resort', day: 'Hari ini', time: '09:30', with: 'Made Wirawan' },
  { id: 2, title: 'Negosiasi kontrak — Prima Medika', day: 'Hari ini', time: '13:00', with: 'dr. Hana' },
  { id: 3, title: 'Kickoff — Surya Energi', day: 'Hari ini', time: '15:30', with: 'Tim Surya' },
]

export const rupiah = (n: number) => 'Rp ' + n.toLocaleString('id-ID')

export const rupiahShort = (n: number) =>
  n >= 1e9 ? `Rp ${(n / 1e9).toFixed(1).replace('.', ',')} M` : n >= 1e6 ? `Rp ${Math.round(n / 1e6).toLocaleString('id-ID')} jt` : rupiah(n)

export type ContactStatus = 'Lead' | 'Prospek' | 'Pelanggan' | 'Tidak aktif'
export const contactStatuses: ContactStatus[] = ['Lead', 'Prospek', 'Pelanggan', 'Tidak aktif']
export interface Contact { id: number; name: string; company: string; email: string; phone: string; status: ContactStatus }

const people = ['Made Wirawan', 'Hana Pratiwi', 'Agus Salim', 'Dewi Anggraini', 'Fajar Nugroho', 'Lina Marlina', 'Yoga Permana', 'Tia Rahmawati', 'Bayu Aji', 'Citra Kirana', 'Doni Saputra', 'Eka Wulandari']
export const contacts: Contact[] = companies.map((c, i) => ({
  id: 2000 + i,
  name: people[i],
  company: c,
  email: `${people[i].split(' ')[0].toLowerCase()}@${c.toLowerCase().replace(/[^a-z]/g, '')}.co.id`,
  phone: `0812-${String(3000 + i * 137).padStart(4, '0')}-${String(1000 + i * 411).slice(0, 4)}`,
  status: contactStatuses[(i * 5) % 4],
}))

export interface Notif { id: number; type: 'deal' | 'task' | 'lead' | 'meeting'; text: string; at: number; read: boolean; to: string }
export const makeNotifications = (): Notif[] => {
  const now = Date.now(), m = 60_000
  return [
    { id: 3001, type: 'lead', text: '3 lead baru masuk dari website', at: now - 5 * m, read: false, to: '/kontak' },
    { id: 3002, type: 'meeting', text: 'Demo produk Bali Resort dimulai 09:30', at: now - 40 * m, read: false, to: '/' },
    { id: 3003, type: 'task', text: 'Tugas "Follow up proposal Kopi Senja" jatuh tempo hari ini', at: now - 3 * 60 * m, read: false, to: '/tugas' },
    { id: 3004, type: 'deal', text: 'Garuda Logistik dipindah ke Menang', at: now - 26 * 60 * m, read: true, to: '/deals' },
  ]
}

export interface Settings { name: string; email: string; notifyApp: boolean; notifyEmail: boolean; notifyDigest: boolean }
export const defaultSettings: Settings = { name: 'Gunawan Admin', email: 'admin@klienkita.id', notifyApp: true, notifyEmail: true, notifyDigest: false }

export type Status = 'todo' | 'doing' | 'review' | 'done'
export type Priority = 'Tinggi' | 'Sedang' | 'Rendah'
export type ProjectState = 'Berjalan' | 'Berisiko' | 'Direncanakan' | 'Selesai'

export interface Member { id: string; name: string; role: string; capacity: number }
export interface Project { id: string; name: string; state: ProjectState; progress: number; due: string; owner: string; members: string[]; summary: string }
export interface Task { id: number; title: string; project: string; assignee: string; status: Status; priority: Priority; due: string }
export interface Notif { id: number; text: string; at: number; read: boolean; to: string }
export interface Activity { id: number; who: string; text: string; at: number }

export const statuses: { id: Status; label: string }[] = [
  { id: 'todo', label: 'Antrean' },
  { id: 'doing', label: 'Dikerjakan' },
  { id: 'review', label: 'Ditinjau' },
  { id: 'done', label: 'Selesai' },
]

export const members: Member[] = [
  { id: 'aulia', name: 'Aulia Rahma', role: 'Product Manager', capacity: 70 },
  { id: 'bima', name: 'Bima Prasetyo', role: 'Engineer', capacity: 92 },
  { id: 'citra', name: 'Citra Lestari', role: 'Designer', capacity: 64 },
  { id: 'dimas', name: 'Dimas Anggara', role: 'Engineer', capacity: 85 },
  { id: 'eka', name: 'Eka Wulandari', role: 'QA Engineer', capacity: 58 },
  { id: 'fajar', name: 'Fajar Nugroho', role: 'Engineering Manager', capacity: 76 },
]
export const memberName = (id: string) => members.find(m => m.id === id)?.name ?? id

export const projects: Project[] = [
  { id: 'p1', name: 'Redesain aplikasi mobile', state: 'Berjalan', progress: 64, due: '2026-12-19', owner: 'aulia', members: ['aulia', 'citra', 'bima'], summary: 'Navigasi baru, onboarding, dan sistem desain untuk iOS dan Android.' },
  { id: 'p2', name: 'Integrasi pembayaran', state: 'Berisiko', progress: 41, due: '2026-12-12', owner: 'fajar', members: ['fajar', 'dimas', 'eka'], summary: 'Menghubungkan tiga penyedia pembayaran dengan rekonsiliasi otomatis.' },
  { id: 'p3', name: 'Portal pelanggan', state: 'Berjalan', progress: 78, due: '2026-12-26', owner: 'aulia', members: ['aulia', 'dimas', 'citra'], summary: 'Pusat bantuan, tagihan, dan riwayat permintaan dalam satu tempat.' },
  { id: 'p4', name: 'Migrasi data analitik', state: 'Direncanakan', progress: 8, due: '2027-01-30', owner: 'fajar', members: ['fajar', 'bima'], summary: 'Memindahkan pipeline pelaporan ke gudang data baru.' },
  { id: 'p5', name: 'Kampanye peluncuran Q1', state: 'Selesai', progress: 100, due: '2026-11-28', owner: 'aulia', members: ['aulia', 'citra'], summary: 'Materi, halaman, dan rangkaian email untuk peluncuran produk.' },
]

const t = (id: number, title: string, project: string, assignee: string, status: Status, priority: Priority, due: string): Task => ({ id, title, project, assignee, status, priority, due })
export const tasks: Task[] = [
  t(1, 'Rancang alur onboarding tiga langkah', 'p1', 'citra', 'doing', 'Tinggi', '2026-12-11'),
  t(2, 'Implementasi bottom navigation', 'p1', 'bima', 'doing', 'Sedang', '2026-12-13'),
  t(3, 'Audit kontras warna komponen', 'p1', 'citra', 'review', 'Sedang', '2026-12-12'),
  t(4, 'Tulis panduan penggunaan token', 'p1', 'aulia', 'todo', 'Rendah', '2026-12-17'),
  t(5, 'Uji aksesibilitas layar pembaca', 'p1', 'eka', 'todo', 'Tinggi', '2026-12-16'),
  t(6, 'Hubungkan penyedia pembayaran kedua', 'p2', 'dimas', 'doing', 'Tinggi', '2026-12-10'),
  t(7, 'Rekonsiliasi transaksi harian', 'p2', 'fajar', 'doing', 'Tinggi', '2026-12-11'),
  t(8, 'Tangani kasus pembayaran ganda', 'p2', 'dimas', 'todo', 'Tinggi', '2026-12-11'),
  t(9, 'Skenario uji pengembalian dana', 'p2', 'eka', 'review', 'Sedang', '2026-12-12'),
  t(10, 'Dokumentasi webhook', 'p2', 'fajar', 'todo', 'Rendah', '2026-12-18'),
  t(11, 'Halaman riwayat permintaan', 'p3', 'dimas', 'review', 'Sedang', '2026-12-15'),
  t(12, 'Tagihan dan unduh faktur', 'p3', 'bima', 'doing', 'Tinggi', '2026-12-17'),
  t(13, 'Pencarian pusat bantuan', 'p3', 'dimas', 'done', 'Sedang', '2026-12-08'),
  t(14, 'Salinan halaman kosong', 'p3', 'aulia', 'done', 'Rendah', '2026-12-05'),
  t(15, 'Prototipe notifikasi dalam aplikasi', 'p3', 'citra', 'todo', 'Sedang', '2026-12-22'),
  t(16, 'Petakan tabel sumber data', 'p4', 'bima', 'todo', 'Sedang', '2027-01-08'),
  t(17, 'Tentukan strategi pemindahan bertahap', 'p4', 'fajar', 'todo', 'Tinggi', '2027-01-12'),
  t(18, 'Kerangka halaman pendaratan', 'p5', 'citra', 'done', 'Sedang', '2026-11-20'),
  t(19, 'Rangkaian email sambutan', 'p5', 'aulia', 'done', 'Sedang', '2026-11-24'),
  t(20, 'Rilis pengumuman', 'p5', 'aulia', 'done', 'Tinggi', '2026-11-28'),
  t(21, 'Perbaiki lonjakan memori di daftar tugas', 'p1', 'bima', 'review', 'Tinggi', '2026-12-14'),
  t(22, 'Ulasan rencana rilis bertahap', 'p2', 'aulia', 'todo', 'Sedang', '2026-12-15'),
]

const now = Date.now()
const min = 60_000
export const notifications: Notif[] = [
  { id: 1, text: 'Tenggat "Integrasi pembayaran" tinggal 2 hari', at: now - 12 * min, read: false, to: '/app/proyek' },
  { id: 2, text: 'Citra meminta ulasan pada alur onboarding', at: now - 55 * min, read: false, to: '/app/papan' },
  { id: 3, text: 'Dimas menyelesaikan "Pencarian pusat bantuan"', at: now - 3 * 60 * min, read: true, to: '/app/tugas' },
  { id: 4, text: 'Sprint 14 dimulai besok pukul 09.00', at: now - 26 * 60 * min, read: true, to: '/app' },
]

export const activity: Activity[] = [
  { id: 1, who: 'dimas', text: 'memindahkan "Halaman riwayat permintaan" ke Ditinjau', at: now - 8 * min },
  { id: 2, who: 'citra', text: 'mengunggah rancangan onboarding v3', at: now - 40 * min },
  { id: 3, who: 'eka', text: 'menambahkan 6 kasus uji pengembalian dana', at: now - 2 * 60 * min },
  { id: 4, who: 'aulia', text: 'memperbarui target sprint 14', at: now - 5 * 60 * min },
  { id: 5, who: 'fajar', text: 'menandai "Integrasi pembayaran" berisiko', at: now - 22 * 60 * min },
]

export const kpiSpark = {
  selesai: [8, 11, 9, 14, 13, 17, 19],
  aktif: [30, 28, 31, 27, 26, 25, 24],
  terlambat: [6, 5, 7, 4, 4, 3, 3],
  kecepatan: [32, 35, 31, 38, 41, 40, 44],
}

export const velocity = [
  { sprint: 'S8', rencana: 30, selesai: 26 },
  { sprint: 'S9', rencana: 32, selesai: 31 },
  { sprint: 'S10', rencana: 34, selesai: 29 },
  { sprint: 'S11', rencana: 36, selesai: 35 },
  { sprint: 'S12', rencana: 38, selesai: 40 },
  { sprint: 'S13', rencana: 40, selesai: 41 },
  { sprint: 'S14', rencana: 42, selesai: 24 },
]

export const burndown = [
  { hari: 'H1', ideal: 42, sisa: 42 },
  { hari: 'H2', ideal: 38, sisa: 40 },
  { hari: 'H3', ideal: 34, sisa: 35 },
  { hari: 'H4', ideal: 30, sisa: 33 },
  { hari: 'H5', ideal: 25, sisa: 27 },
  { hari: 'H6', ideal: 21, sisa: 24 },
  { hari: 'H7', ideal: 17, sisa: 18 },
  { hari: 'H8', ideal: 13, sisa: null },
  { hari: 'H9', ideal: 8, sisa: null },
  { hari: 'H10', ideal: 0, sisa: null },
]

export const workload = [
  { name: 'Selesai', value: 41 },
  { name: 'Dikerjakan', value: 24 },
  { name: 'Ditinjau', value: 12 },
  { name: 'Antrean', value: 23 },
]

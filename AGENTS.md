# AGENT.md — Rangka

Panduan untuk agent dan kontributor yang mengerjakan project ini. Baca seluruhnya sebelum mengubah UI.

## Ringkasan
**Rangka** adalah contoh aplikasi manajemen proyek tim: landing page (`/`) dan dashboard (`/app/*`). **Hanya frontend, tanpa backend**: data berasal dari `src/data/mock.ts` dan disimpan di `localStorage` lewat `src/store/app.tsx`. Tujuan project: membuktikan bahwa skill `ui-design` (prinsip + common mistakes) menghasilkan UI yang tidak terasa "AI slop". Bahasa antarmuka: **Bahasa Indonesia**; tema terang + gelap.

## Stack
React 19, Vite, TypeScript, Tailwind CSS 4, **shadcn/ui (base-nova, Base UI)**, react-router, recharts (lewat `ui/chart`), `@dnd-kit/react` (kanban), lucide-react, next-themes, sonner.

## Perintah
```bash
npm run dev            # dev server (cek dulu apakah sudah berjalan: Vite memakai command lock)
npm run build          # tsc -b && vite build
npx tsc -b             # typecheck
npx oxlint             # lint (harus 0 error)
npx shadcn@latest add <komponen>   # tambah komponen shadcn, lalu kustomisasi sekali (lihat di bawah)
```

## Struktur
```
src/
  components/ui/        shadcn, SUDAH dikustomisasi sesuai prinsip (Button, Tabs, Sidebar, overlay shadow)
  components/landing/   bagian landing page
  components/app/       shell dashboard (sidebar, topbar, command palette, dialog, baris tugas, KPI)
  pages/landing, pages/app
  hooks/                useTween (angka), useFlip (animasi urutan list), useIntentMenu (menu hover), useInView
  lib/                  utils (cn), safeZone (geometri zona aman), brand, time
  store/app.tsx         reducer + localStorage + toast Urungkan
  data/mock.ts          data contoh
  index.css             token tema, utilitas: shadow-raised, press, .pattern*, reduced-motion
.claude/skills/ui-design/   SKILL.md + references/ (sumber kebenaran prinsip desain)
```
Alias `@/` = `src/`. Nama produk satu tempat: `src/lib/brand.ts`.

## Prinsip desain (WAJIB)
Sebelum membuat atau mengubah UI, muat skill **`ui-design`** (`.claude/skills/ui-design/SKILL.md`), baca referensi yang relevan, dan jalankan checklist-nya sebelum selesai. Ringkasan:

| Prinsip | Aturan inti | Referensi |
|---|---|---|
| Hit area | Gap antar item list tertutup `::before`; tidak ada hover berkedip | `interaction-hit-areas.md` |
| Tap target | Semua kontrol ≥ 44px (ikon kecil + padding / `::before`); semua aksi lewat `Button` | `tap-target-size.md` |
| Radius & spasi | Radius dalam = `max(0, luar − padding)`; spasi kelipatan 4px | `radius-and-spacing.md` |
| Kedalaman & permukaan | `shadow-raised` (3 lapis) untuk overlay; dark mode: 950 → 900 → 800 → 700 | `depth-and-surfaces.md` |
| Warna | 60:30:10, satu aksen (indigo), warna status hanya semantik | `color-balance.md` |
| Microinteraction | Press 0.96, indikator tab bergeser, angka di-tween + `tabular-nums`, urutan beranimasi, hapus + Urungkan, reduced-motion | `microinteractions.md` |
| Drag and drop | dnd-kit, seluruh kartu draggable, cancel revert, urutan tersimpan, alternatif non-drag | `drag-and-drop.md` |
| Intent pointer | Menu hover: zona aman 5 titik + jeda 50ms (`useIntentMenu`) | `navigation-pointer-intent.md` |
| Pola latar | Mengikuti layout, memudar, bermakna (status/bahaya/kosong) | `background-patterns.md` |

### Konvensi turunan
- **Jangan membuat `<button>` ad-hoc.** Gunakan `Button` (`variant`: default, secondary, outline, ghost, text, destructive, destructive-text, link; `size`: default, sm, lg, icon, icon-sm, icon-xs). Ukuran visual kecil tetap punya area klik 44px.
- Komponen shadcn baru: tambahkan dengan CLI, lalu **sekali** sesuaikan: `shadow-raised` pada overlay, `press` pada kontrol, radius konsentris, spasi skala 4px. Jangan menyalin kelas kustom per pemakaian.
- Warna lewat token (`bg-card`, `text-muted-foreground`, `text-brand`, `bg-primary/10`), bukan hex/skala Tailwind acak. Avatar netral (tanpa hue per orang).
- Perubahan angka memakai `useTween` dari **nilai numerik** + fungsi format; urutan list yang berubah memakai `useFlip`; hapus selalu bisa diurungkan (`actions.deleteTask` / `deleteProject`).
- Pola (`.pattern*`) hanya dekoratif: `aria-hidden`, di luar container `space-y-*`, ukuran sel sejajar padding layout.
- Zona bahaya memakai desain yang sudah disetujui (lihat "Confirmed reference" di `background-patterns.md`, dipakai di `pages/app/SettingsPage.tsx`).

## Menambah prinsip desain baru
Prinsip akan bertambah. Setiap prinsip = satu siklus kecil, satu commit:
1. Tulis `.claude/skills/ui-design/references/<topik>.md` (masalah, aturan, implementasi di stack ini, do/don't, cara verifikasi).
2. Tambahkan baris di tabel referensi dan item di checklist `SKILL.md`.
3. Audit app terhadap prinsip baru, terapkan perbaikan (kustomisasi komponen di `components/ui` bila perlu).
4. Catat keputusan yang disetujui pengguna di bagian "applied in this project" / "Confirmed reference" pada file referensi.
5. Tambahkan baris di tabel "Prinsip desain" di atas.
6. Verifikasi (di bawah) lalu commit dengan pesan `feat(principle): <topik>`.

## Verifikasi sebelum selesai
1. `npx tsc -b`, `npx oxlint` (0 error), `npx vite build`.
2. Untuk kelas Tailwind arbitrer/varian data-attribute: grep CSS hasil build memastikan kelasnya dihasilkan.
3. Uji di browser: 1440px dan 390px, terang + gelap; hover/klik di gap, tombol ikon ≥ 44px (cek ukuran komputasi), drag kanban lintas kolom + Esc, menu hover dengan gerak diagonal, hapus + Urungkan, `prefers-reduced-motion`, keyboard (Tab/Enter/Esc/⌘K).
4. Audit terhadap checklist `SKILL.md`; perbaiki temuan.

## Git
- Satu branch per fase besar (`feat/...`); commit kecil per halaman atau per prinsip, pesan jelas.
- Jangan menghentikan proses yang tidak Anda mulai (mis. dev server milik pengguna di port 5173).

## Catatan diketahui
- Konsol dev menampilkan peringatan React "script tag" dari `next-themes` (inline script FOUC). Tidak memengaruhi fungsi; abaikan atau ganti ke penyedia tema sendiri.
- API `@dnd-kit/react` masih 0.x; cek docs sebelum mengubah penggunaan.

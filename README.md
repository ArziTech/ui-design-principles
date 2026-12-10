# Rangka + skill `ui-design`

Repo ini berisi dua hal:

1. **Skill `ui-design`** untuk Claude Code: kumpulan prinsip desain UI, common mistakes, dan pola implementasi supaya UI yang dihasilkan agent tidak terasa generik ("AI slop").
2. **Rangka**, contoh aplikasi manajemen proyek tim (landing page + dashboard, frontend saja) yang dibuat untuk menerapkan dan menguji skill tersebut.

## Skill `ui-design`

### Apa itu
Skill adalah paket instruksi yang dimuat Claude Code saat tugasnya cocok. `ui-design` aktif ketika Anda meminta agent **membuat, mengubah, atau mereview UI** (komponen, halaman, layout, styling). Ia memaksa agent membaca prinsip yang relevan sebelum menulis kode, lalu memeriksa hasilnya dengan checklist.

Lokasi: [`.claude/skills/ui-design/`](./.claude/skills/ui-design)

```
.claude/skills/ui-design/
  SKILL.md                 # kapan dipakai, alur kerja, indeks referensi, checklist common mistakes
  references/
    interaction-hit-areas.md      # gap antar item tidak boleh membuat hover berkedip
    tap-target-size.md            # kontrol ≥ 44px, semua aksi lewat Button
    radius-and-spacing.md         # radius konsentris + spasi kelipatan 4px
    depth-and-surfaces.md         # shadow tiga lapis + elevasi permukaan dark mode
    color-balance.md              # 60:30:10, satu aksen
    microinteractions.md          # press, tab, angka, sort, undo, reduced-motion
    drag-and-drop.md              # dnd-kit, seluruh kartu draggable
    navigation-pointer-intent.md  # menu hover: zona aman 5 titik + jeda 50ms
    background-patterns.md        # pola yang mengikuti layout dan bermakna
```

`SKILL.md` ringkas; detail ada di `references/` dan hanya dibaca bila relevan (progressive disclosure), jadi konteks agent tetap kecil.

### Prinsip yang tercakup
| Prinsip | Inti aturan |
|---|---|
| Hit area | Gap di list ditutup `::before` supaya hover tidak berkedip dan klik di celah tetap bekerja |
| Tap target | Ikon kecil tetap kecil, area sentuh ≥ 44×44px; jangan membuat `<button>` ad-hoc |
| Radius & spasi | Radius dalam = `max(0, luar − padding)`; spasi hanya kelipatan 4px |
| Kedalaman | Overlay memakai ambient + contact shadow + edge highlight; dark mode: lebih terang = lebih dekat |
| Warna | 60% dominan, 30% sekunder, 10% aksen; satu aksen, warna status hanya semantik |
| Microinteraction | Respons cepat, bisa diinterupsi, `tabular-nums`, urutan beranimasi, hapus bisa diurungkan, hormati `prefers-reduced-motion` |
| Drag and drop | Item lain bergeser saat diseret, Esc membatalkan, urutan tersimpan, ada alternatif non-drag |
| Intent pointer | Menu hover tidak tertutup saat kursor bergerak diagonal, tanpa delay panjang |
| Pola latar | Sejajar layout, memudar, dan bermakna (status, bahaya, kosong) |

### Cara memakai
Skill dimuat otomatis dari `.claude/skills/` saat Anda membuka Claude Code di repo ini. Cukup minta pekerjaan UI seperti biasa:

```text
Buatkan halaman Tim dengan kartu anggota dan beban kerja.
Audit komponen Sidebar terhadap prinsip di skill ui-design, lalu perbaiki.
Tambahkan dropdown dengan submenu di topbar.
```

Agent akan: (1) membaca `SKILL.md` dan referensi yang cocok, (2) mengimplementasikan sesuai aturan, (3) menjalankan checklist dan verifikasi (`tsc`, lint, build, uji browser) sebelum menyatakan selesai.

Anda juga bisa memanggilnya eksplisit dengan `/ui-design`, atau meminta "review UI ini dengan skill ui-design".

**Memakai skill di project lain:** salin folder `.claude/skills/ui-design/` ke `.claude/skills/` project tujuan (hanya project itu), atau ke `~/.claude/skills/ui-design/` (semua project). Sesuaikan bagian yang spesifik stack (Tailwind 4, shadcn/Base UI, dnd-kit) bila stack-nya berbeda.

### Menambah prinsip baru
Prinsip akan terus bertambah. Satu prinsip = satu siklus kecil:

1. Tulis `references/<topik>.md` (masalah, aturan, implementasi, do/don't, cara verifikasi).
2. Tambahkan baris di tabel referensi dan item checklist di `SKILL.md`.
3. Audit dan terapkan di app contoh; catat keputusan yang disetujui di file referensi.
4. Perbarui tabel prinsip di [`AGENT.md`](./AGENT.md) dan commit (`feat(principle): <topik>`).

## Rangka (aplikasi contoh)
Landing page (`/`) dan dashboard (`/app`: Ringkasan, Proyek, Papan, Tugas, Tim, Laporan, Pengaturan). Tanpa backend: data contoh disimpan di `localStorage`.

Stack: React 19, Vite, TypeScript, Tailwind CSS 4, shadcn/ui (Base UI), react-router, recharts, dnd-kit.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc -b && vite build
npx oxlint         # lint
```

Panduan lengkap untuk agent dan kontributor (struktur, konvensi, verifikasi, git): [AGENT.md](./AGENT.md).

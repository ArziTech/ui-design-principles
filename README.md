# ui-design: skill Claude Code untuk UI yang tidak terasa "AI slop"

Skill [Claude Code](https://claude.com/claude-code) berisi prinsip desain UI, common mistakes, dan pola implementasi. Aktif saat Anda meminta agent **membuat, mengubah, atau mereview UI** (komponen, halaman, layout, styling): agent membaca prinsip yang relevan sebelum menulis kode, lalu memeriksa hasilnya dengan checklist.

Implementasi referensi (aplikasi React yang dibuat dengan skill ini) ada di branch [`dev`](https://github.com/ArziTech/ui-design-principles/tree/dev).

## Isi

```
.claude/skills/ui-design/
  SKILL.md                      # kapan dipakai, alur kerja, indeks referensi, checklist
  references/
    interaction-hit-areas.md    # gap antar item tidak boleh membuat hover berkedip
    tap-target-size.md          # kontrol ≥ 44px, semua aksi lewat satu Button
    radius-and-spacing.md       # radius konsentris + spasi kelipatan 4px
    depth-and-surfaces.md       # shadow tiga lapis + elevasi permukaan dark mode
    color-balance.md            # 60:30:10, satu aksen
    microinteractions.md        # press, tab, angka, sort, undo, reduced-motion
    drag-and-drop.md            # dnd-kit, seluruh kartu draggable
    navigation-pointer-intent.md  # menu hover: zona aman 5 titik + jeda 50ms
    background-patterns.md      # pola yang mengikuti layout dan bermakna
```

`SKILL.md` ringkas; detail ada di `references/` dan hanya dibaca bila relevan, jadi konteks agent tetap kecil.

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

Contoh kode memakai React + Tailwind CSS 4 (+ shadcn/Base UI, dnd-kit), tetapi aturannya tidak terikat framework.

## Instalasi

Skill adalah folder `ui-design` yang diletakkan di direktori skills Claude Code.

**Untuk satu project** (disarankan; ikut di-commit bersama project):

```bash
git clone --depth 1 https://github.com/ArziTech/ui-design-principles.git /tmp/ui-design-principles
mkdir -p .claude/skills
cp -r /tmp/ui-design-principles/.claude/skills/ui-design .claude/skills/
```

**Untuk semua project di mesin Anda:**

```bash
git clone --depth 1 https://github.com/ArziTech/ui-design-principles.git /tmp/ui-design-principles
mkdir -p ~/.claude/skills
cp -r /tmp/ui-design-principles/.claude/skills/ui-design ~/.claude/skills/
```

Mulai sesi Claude Code baru (atau jalankan ulang) agar skill terbaca. Cek dengan menanyakan "skill apa yang tersedia?"; `ui-design` harus ada di daftar.

**Memperbarui:** ulangi `git clone` dan `cp -r` (timpa folder `ui-design`).

## Cara menggunakan

Skill dimuat otomatis dari deskripsinya saat tugasnya cocok. Cukup minta pekerjaan UI seperti biasa:

```text
Buatkan halaman Tim dengan kartu anggota dan beban kerja.
Audit komponen Sidebar terhadap skill ui-design, lalu perbaiki.
Tambahkan dropdown dengan submenu di topbar.
```

Agent akan:
1. membaca `SKILL.md` dan referensi yang cocok dengan elemen yang dibuat;
2. mengimplementasikan sesuai aturan di referensi;
3. menjalankan checklist common mistakes dan verifikasi (typecheck, lint, build, uji di browser) sebelum menyatakan selesai.

Anda juga bisa memanggilnya langsung dengan `/ui-design`, atau meminta "review UI ini dengan skill ui-design".

**Menyesuaikan:** referensi memakai contoh React + Tailwind. Untuk stack lain, ubah bagian implementasinya dan pertahankan aturan intinya.

**Menambah prinsip baru:** buat `references/<topik>.md` (masalah, aturan, implementasi, do/don't, cara verifikasi), lalu tambahkan baris di tabel referensi dan item di checklist `SKILL.md`.

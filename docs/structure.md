# Struktur Project

Aturan penataan folder untuk project portofolio Next.js (App Router, tanpa folder `src/`). Ikuti saat menambah, memindahkan, atau mengubah file.

## Struktur
```
app/
  favicon.ico, globals.css, layout.tsx, page.tsx
components/
  layout/     Navbar, NavLinks, Footer, ThemeToggle, BackToTop
  sections/   Hero, Work, About, Experience, Contact
  ui/         ProjectItem, SkillCard, SocialIcon, RotatingText, RevealObserver
data/         site.ts, projects.ts (sumber konten saat ini), types.ts
lib/          supabase.ts (client Supabase, baru tersambung, belum dipakai untuk data)
public/
  images/
    profile/    foto profil
    projects/   tangkapan layar proyek
docs/
  structure.md
  design/       desktop-light.png, desktop-dark.png, mobile-light.png, mobile-dark.png
CLAUDE.md       mengimpor @docs/structure.md
```

## Aturan
- `page.tsx` hanya merakit section berurutan, tanpa konten atau gaya sendiri.
- Teks, daftar proyek, keahlian, pengalaman, menu, dan tautan hanya ada di `data/`. Tipenya di `data/types.ts`. Komponen hanya membaca dari sana. Saat ini semua konten bersumber dari `data/`.
- Satu komponen per file. Komponen kecil yang dipakai ulang atau dipakai oleh section masuk ke `components/ui/`.
- Server Component adalah default. Pakai `"use client"` hanya jika butuh interaksi.
- Impor memakai alias `@/` (ke root project), bukan `../../`.
- Warna dan tema hanya didefinisikan sebagai token di `globals.css`. Komponen tidak menulis kode hex.
- Gambar ada di `public/images/`. Nama file huruf kecil dengan tanda hubung.
- Komponen memakai PascalCase. File data dan util memakai camelCase.
- Jangan simpan aset bawaan template yang tidak terpakai di `public/`.
- Kunci rahasia hanya di `.env.local`, tidak pernah di-commit.
- `docs/design/` berisi screenshot desain final sebagai acuan. Perbarui saat tampilan berubah.

## Supabase (rancangan, belum dipakai untuk data)
- `lib/` untuk akses eksternal dan utilitas. Supabase saat ini hanya tersambung.
- Jika data proyek nanti dipindah ke Supabase, fungsi pengambilannya bernama `lib/getProjects.ts`. Pola yang sama untuk data lain: `getSkills.ts`, `getExperience.ts`.
- Jika file Supabase bertambah (client dan server), kelompokkan ke `lib/supabase/`.
- Saat pindah ke Supabase, `data/projects.ts` tetap dipakai untuk tipe dan data cadangan sampai migrasi selesai.

## Cara menambah
- Proyek baru: tambah satu objek di `data/projects.ts` dan gambarnya di `public/images/projects/`.
- Section baru: buat file di `components/sections/`, lalu pasang di `page.tsx`.
- Halaman baru: buat `app/<nama>/page.tsx`.
- Warna atau tema baru: ubah token di `globals.css`.
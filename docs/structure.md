# Struktur Project

Aturan penataan folder untuk project portofolio Next.js (App Router, tanpa folder `src/`). Ikuti saat menambah, memindahkan, atau mengubah file.

## Struktur
```
app/
  favicon.ico, globals.css, layout.tsx, page.tsx
  styles/     theme.css, hero.css (CSS animasi; diimpor di layout.tsx setelah globals.css)
components/
  layout/     Navbar, NavLinks, Footer, ThemeToggle, BackToTop
  sections/   Hero, Work, About, Experience, Contact
    hero/     HeroGridDraw, HeroSpotlight, HeroGridBulge, HeroGridWave, RotatingText (hanya dipakai Hero)
  ui/         ProjectItem, SkillCard, SocialIcon, RevealObserver, FooterEmail, BoxedName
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
- CSS animasi yang panjang dikelompokkan di `app/styles/` per topik; `globals.css` memegang token dan gaya dasar.
- Gambar ada di `public/images/`. Nama file huruf kecil dengan tanda hubung. Jangan simpan aset bawaan template yang tidak terpakai di `public/`.
- Komponen memakai PascalCase. File data dan util memakai camelCase.
- Kunci rahasia hanya di `.env.local`, tidak pernah di-commit.
- Jangan memindahkan atau mengganti nama folder yang sudah ada saat mengerjakan fitur baru. Jika struktur perlu diubah, usulkan dulu dan tunggu persetujuan. Saat ragu menaruh file di mana, tanyakan, jangan membuat folder baru sembarangan.
- Jika `components/ui/` berisi lebih dari 10 file, usulkan pengelompokan ke subfolder (misalnya `ui/work/`, `ui/about/`) atau pemindahan komponen yang hanya dipakai satu section ke dekat section itu. Usulkan dulu dan tunggu persetujuan.
- Aturan yang sama berlaku untuk `data/`: jika satu file data melewati sekitar 200 baris, usulkan pemecahan per topik.

## Supabase (rancangan, belum dipakai untuk data)
- `lib/` untuk akses eksternal dan utilitas. Supabase saat ini hanya tersambung.
- Jika data proyek nanti dipindah ke Supabase, fungsi pengambilannya bernama `lib/getProjects.ts`. Pola yang sama untuk data lain: `getSkills.ts`, `getExperience.ts`.
- Jika file Supabase bertambah (client dan server), kelompokkan ke `lib/supabase/`.
- Selama migrasi, `data/projects.ts` tetap dipakai sebagai data cadangan sampai migrasi selesai.

## Menambah sesuatu
Pola yang sudah ada:
- Proyek baru: tambah satu objek di `data/projects.ts` dan gambarnya di `public/images/projects/`.
- Section baru: buat file di `components/sections/`, lalu pasang di `page.tsx`.
- Warna atau tema baru: ubah token di `globals.css`.

Fitur lain yang belum punya pola, ikuti urutan ini:
1. Tampilan masuk ke `components/`: bagian halaman di `sections/`, bagian yang muncul di semua halaman di `layout/`, potongan kecil yang dipakai ulang di `ui/`. Jika satu fitur butuh banyak komponen, buat subfolder khusus (misalnya `components/sections/work/`).
2. Konten dan teks masuk ke `data/`, dengan tipe baru di `data/types.ts`.
3. Logika yang dipakai ulang masuk ke folder baru sesuai jenisnya, dibuat hanya saat dibutuhkan: `hooks/` untuk hook React, `lib/` untuk akses eksternal dan fungsi bantu (nama file kata kerja, misalnya `sendMessage.ts`).
4. Kode server ada di `app/`: server action di `app/actions/`, endpoint di `app/api/<nama>/route.ts`. Halaman baru di `app/<nama>/page.tsx` atau `app/<nama>/[slug]/page.tsx`, dengan metadata SEO di halaman itu atau di `layout.tsx`. Jangan taruh kode server di komponen tampilan.
5. Variabel environment baru ditambahkan ke `.env.local`, dan daftar namanya (tanpa nilai) ke `.env.example`.
6. Setelah fitur selesai: perbarui `docs/structure.md` jika ada folder atau pola baru, dan perbarui `docs/design/` jika tampilan berubah.
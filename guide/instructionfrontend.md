# Tugas: Bangun website portofolio single page dengan Next.js

Saya sedang belajar Next.js. Bangun website portofolio pribadi satu halaman sesuai spesifikasi di bawah. Jika saya melampirkan gambar mockup, pakai sebagai acuan visual. Kalau gambar dan teks ini berbeda, ikuti teks ini.

## Cara kerja
1. Periksa dulu isi folder ini, lalu jelaskan rencana dan struktur file. Tunggu persetujuan saya sebelum menulis kode.
2. Kerjakan bertahap: setup, layout dan navbar, tiap section, lalu responsif dan pengecekan.
3. Setelah tiap tahap, jelaskan singkat dalam bahasa Indonesia apa yang dibuat dan alasannya. Boleh bandingkan dengan konsep di Laravel/Blade.
4. Jangan tambahkan fitur, section, library UI, atau animasi di luar spesifikasi.

## Teknologi
- Next.js versi stabil terbaru, App Router, TypeScript, Tailwind CSS (ikuti cara konfigurasi dari versi yang terpasang).
- Font lewat `next/font/google`: **Manrope** (judul, 600-800) dan **Inter** (teks, 400-600).
- Gambar lewat `next/image`.
- Server Component saja, kecuali benar-benar butuh client.
- Belum perlu database, Supabase, atau CMS. Siap deploy ke Vercel.

## Struktur
- `app/layout.tsx`, `app/page.tsx`, `app/globals.css`
- `components/`: `Navbar`, `Hero`, `Work`, `ProjectItem`, `About`, `SkillCard`, `Experience`, `Contact`, `Footer`
- `data/portfolio.ts`: semua teks, proyek, keahlian, pengalaman, dan tautan, lengkap dengan tipe TypeScript. Komponen tidak menulis konten secara langsung.
- `public/images/`: foto dan tangkapan layar proyek. Selama belum ada file, tampilkan kotak placeholder dengan teks keterangannya.

## Arah desain
Modern, profesional, tegas, minimalis, sederhana. Aksen gelap. Tanpa gradien, bayangan, emoji, tanda panah dekoratif, garis kecil sebelum label, label huruf kapital berjarak, atau tanda "--".

### Token warna
| Nama | Nilai | Dipakai untuk |
|---|---|---|
| accent | `#161B22` | latar navbar, hero, contact, footer; garis judul; tautan |
| ink | `#161B22` | teks utama |
| body | `#4A525C` | paragraf |
| muted | `#5C646E` | nomor proyek, tanggal |
| chip-text | `#3A414A` | teks label teknologi |
| surface | `#F2F3F4` | latar About dan label teknologi |
| line | `#D9DCE0` | garis pemisah |
| placeholder | `#EEF0F2` (proyek), `#DCDFE3` (foto) | kotak gambar kosong, teks `#3F4859` |
| on-dark-muted | `#B4BCC6` | teks redup di latar gelap |
| on-dark-line | `rgba(255,255,255,0.14)` | garis di latar gelap |

### Aturan umum
- Teks dasar Inter 16px, line-height 1.65.
- Kontainer: lebar maksimum 1200px termasuk padding samping 32px, di tengah.
- Padding vertikal section 96px (di HP boleh 64px).
- Radius: 2px untuk semua tombol, label, dan foto; 4px untuk kartu keahlian dan gambar proyek.
- Smooth scroll (hormati `prefers-reduced-motion`), `scroll-margin-top` seukuran navbar.
- Tautan: underline saat hover, jarak 5px. Fokus keyboard harus terlihat jelas di latar terang maupun gelap.
- Area sentuh tautan dan tombol minimal 44px.
- Judul section (Work dan Experience): Manrope 800, 40px, line-height 1.2, letter-spacing -0.025em, dengan garis atas 3px warna accent dan jarak 20px.

## Urutan halaman
Navbar, Hero (`#home`), Work (`#work`), About (`#about`), Experience (`#experience`), Contact (`#contact`), Footer. Bahasa seluruh website: Inggris (`lang="en"`).

### 1. Navbar
- Sticky di atas, latar accent, teks putih, garis bawah on-dark-line, padding vertikal 16px.
- Kiri: "Your Name" (Manrope 800, 20px) menuju `#home`.
- Menu **tepat di tengah** halaman: Work, About, Experience, Contact (15px, medium, jarak 40px). Pakai grid 3 kolom `1fr auto 1fr`.
- Di HP: nama dan menu tersusun dua baris, rata tengah, tanpa hamburger. Pastikan `scroll-margin-top` menyesuaikan.

### 2. Hero
- Latar accent, semua rata tengah, padding atas 152px dan bawah 160px (di HP dikurangi), jarak antarelemen 28px.
- H1: "I design and build clean, reliable websites." Manrope 800, `clamp(42px, 5.6vw, 76px)`, line-height 1.12, letter-spacing -0.035em, maks 900px, `text-wrap: balance`.
- Paragraf (19px, on-dark-muted, maks 580px): "Hi, I'm [Your Name], a web developer based in Bali. I turn ideas into simple, fast websites that are easy to use."
- Tombol tinggi 52px, padding samping 28px, semibold, jarak 14px:
  - "View My Work" ke `#work`: latar putih, teks accent.
  - "Get in Touch" ke `#contact`: garis tepi 1px `#7D8793`, teks putih.

### 3. Work
- Latar putih. Judul "Selected Work".
- Jarak judul ke daftar 48px. Satu proyek per baris, jarak antarproyek 72px.
- Tiap proyek **tanpa kotak bingkai**: garis atas 1px line, padding atas 32px, jarak teks ke gambar 32px.
- **Bagian atas** (teks), flex, item rata bawah, boleh wrap:
  - Kiri (jarak 12px): nomor dan kategori "01 · Frontend" (14px semibold muted); judul (Manrope, 28px); deskripsi (body, maks 680px); label teknologi (13px medium, padding 4px 12px, latar surface, jarak 8px).
  - Kanan: tautan teks "View project" (semibold, accent, underline, jarak 6px). Beri `aria-label` berisi judul proyek.
- **Bagian bawah**: tangkapan layar desktop selebar kontainer, rasio **21:9**, `object-cover object-top`.

Data proyek:
| No | Kategori | Judul | Teknologi |
|---|---|---|---|
| 01 | Frontend | [Project One Title] | Laravel, Tailwind CSS, MySQL |
| 02 | Full Stack | [Project Two Title] | Next.js, Supabase, Vercel |
| 03 | Backend | [Project Three Title] | PHP, Laravel, JavaScript |

Deskripsi tiap proyek: "[Describe the website, the problem it solves, and your role in building it.]"

### 4. About
- Latar surface. Flex wrap, rata tengah vertikal, jarak baris 56px dan kolom 72px.
- Kiri (basis 360px, maks 460px): foto rasio 4:5 ("Your portrait photo"), jarak 20px, lalu "[Your Name]" (Manrope 800, 20px) dan "Web Developer, based in Bali, Indonesia" (15px, body).
- Kanan (mengisi sisa, basis 480px, jarak 24px):
  - H2 "About Me" (gaya judul section tanpa garis atas).
  - Pembuka (Manrope 600, 26px, line-height 1.5): "I'm [Your Name], a student and web developer from Bali who enjoys turning ideas into useful products for the web."
  - Paragraf (18px, line-height 1.75, body): "I like websites that are clear and straightforward. When I start a project, I first try to understand who will use it and what they need to get done, then shape the layout and features around that."
  - Paragraf: "I'm currently deepening my skills in Next.js, Supabase, and Vercel, alongside my experience with Laravel. I enjoy learning by building real projects and improving them step by step."
- Di bawah keduanya, selebar kontainer: **tiga kartu sejajar horizontal** (1 kolom di HP), jarak 24px. Kartu putih polos tanpa garis tepi, padding 32px, jarak 20px, judul Manrope 18px, label sama seperti di Work.
  - Frontend: HTML, CSS, JavaScript, Tailwind CSS, Next.js
  - Backend: PHP, Laravel, MySQL, Supabase
  - Tools: Git, GitHub, Vercel, VS Code

### 5. Experience
- Latar putih, garis atas 1px line. Judul "Experience", jarak antarblok 48px.
- Dua grup dengan subjudul Manrope 24px: "Work Experience" (2 entri) dan "Education" (1 entri).
- Tiap entri: garis atas 1px line, padding vertikal 28px, dua kolom (tanggal 180px di kiri, isi di kanan; menumpuk di HP). Jarak kolom 40px.
- Isi: judul Manrope 20px, nama instansi semibold accent, deskripsi body.
- Work: "[Start year] to [End year]", "[Role or Position]", "[Company or Organization]", "[Your main responsibility and one concrete result.]"
- Education: "[Start year] to [End year]", "[Degree and Major]", "[Your University]", "[Relevant courses, research, or campus activities.]"

### 6. Contact
- Latar accent, rata tengah, padding vertikal 112px, jarak 24px.
- H2 "Let's work together." Manrope 800, `clamp(40px, 5vw, 64px)`, line-height 1.15, letter-spacing -0.03em.
- Paragraf (18px, on-dark-muted, maks 500px): "Have a project or opportunity in mind? I'd be glad to hear about it."
- Tombol "Send an Email" (`mailto:you@example.com`): latar putih, teks accent, tinggi 52px.
- Tautan GitHub, LinkedIn, Instagram berjajar, jarak 40px, jarak atas 24px.

### 7. Footer
- Latar accent, garis atas on-dark-line, teks 14px on-dark-muted, padding vertikal 24px.
- Kiri: "© 2026 [Your Name]. All rights reserved." Kanan: "Back to top" ke `#home`.

## Selesai jika
- `npm run lint` dan `npm run build` lolos tanpa error.
- Tampilan rapi di lebar 390px, 768px, dan 1440px, tanpa scroll horizontal.
- Semua menu mengarah ke section yang benar dan judulnya tidak tertutup navbar.
- HTML semantik dengan urutan heading yang benar, `alt` pada gambar, dan metadata (title dan description) terisi.
- Beri saya daftar placeholder yang perlu diganti dan file tempat menggantinya.

// =====================================================================
// SEMUA ISI WEBSITE ADA DI SINI, termasuk daftar proyek.
// Komponen hanya menampilkan data ini. Untuk mengubah teks, ubah di file ini saja.
// =====================================================================

// ---------- Tipe data ----------
export type NavLink = { label: string; href: string };
export type SocialLink = { label: string; href: string };
export type SkillGroup = { title: string; items: string[] };

export type Project = {
  category?: string; // misalnya "Frontend"
  title: string;
  description: string;
  tech: string[]; // misalnya ["Next.js", "Supabase"]
  url?: string; // tautan "View project"
  image?: string; // file di folder public, misalnya "/images/project-one.png"
};

export type TimelineEntry = {
  period: string;
  title: string;
  organization: string;
  description: string;
};

// ---------- Profil ----------
export const profile = {
  // Nama di navbar dan judul tab browser.
  navName: "Angga Darma",
  // TODO: ganti dengan nama lengkap Anda. Dipakai di hero, About, dan footer.
  fullName: "I Putu Angga Darma Prasetia",
  // TODO: ganti dengan email Anda. Dipakai tombol "Send an Email".
  email: "anggadarma.personal@gmail.com",
  // Keterangan di bawah foto di bagian About.
  role: "Web Developer, based in Denpasar · Bali, Indonesia",
  // Foto di bagian About. Simpan filenya di public/images/.
  // Hapus bagian "photo" ini kalau ingin menampilkan kotak placeholder.
  photo: {
    src: "/images/myphotos.png",
    alt: "Black and white portrait looking to the side while leaning on a wooden railing",
  },
};

export const siteMeta = {
  title: `${profile.navName} | Web Developer`,
  description:
    "Portfolio of a web developer: selected work, skills, experience, and contact details.",
};

// ---------- Navbar ----------
export const navLinks: NavLink[] = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

// ---------- Hero ----------
export const hero = {
  // Judul Hero dipecah tiga baris: "muted" abu-abu, "main" putih, "highlight" putih berlatar kotak.
  // Dibaca berurutan jadi satu kalimat: "Designing and developing for the web."
  title: {
    muted: "Always learning, designing,",
    main: "and building projects",
    highlight: "for the web.",
    // Frasa yang diketik bergantian di kotak baris ketiga (diputar dua kali), lalu berhenti di "highlight".
    rotating: ["for the web.", "for people.", "step by step."],
  },
  // TODO: sesuaikan kalimatnya.
  intro: `Hi, I'm ${profile.navName}, a student and web developer from Bali. Here you'll find the projects I've worked on and the tools I use.`,
};

// ---------- Work ----------
// TODO: ganti dengan proyek Anda yang sebenarnya. Satu objek = satu proyek.
// Kolom yang boleh dikosongkan atau dihapus: category, url, image.
//   url   -> kalau diisi, tombol "View project" muncul
//   image -> file di public/images/, misalnya "/images/proyek-satu.png"
//
// Sementara ini proyek ditulis manual di sini. Nanti, saat CMS dan Supabase siap,
// daftar ini diganti dengan hasil getProjects() dari lib/projects.ts (sudah disiapkan).
export const projects: Project[] = [
  {
    category: "Frontend",
    title: "[Project One Title]",
    description: "[Describe the website, the problem it solves, and your role in building it.]",
    tech: ["Laravel", "Tailwind CSS", "MySQL"],
  },
  {
    category: "Full Stack",
    title: "[Project Two Title]",
    description: "[Describe the website, the problem it solves, and your role in building it.]",
    tech: ["Next.js", "Supabase", "Vercel"],
  },
  {
    category: "Backend",
    title: "[Project Three Title]",
    description: "[Describe the website, the problem it solves, and your role in building it.]",
    tech: ["PHP", "Laravel", "JavaScript"],
  },
];

// ---------- About ----------
// TODO: ganti semua kalimat di bagian ini dengan kalimat Anda sendiri.
export const about = {
  // Kalimat besar dua warna di sebelah foto: "main" berwarna gelap, "muted" berwarna abu.
  headline: {
    main: "Simple on the surface,",
    muted: "careful underneath.",
  },
  lead: `I'm ${profile.navName}, a student and web developer from Bali who enjoys turning ideas into useful products for the web.`,
  paragraphs: [
    "I like websites that are clear and straightforward. When I start a project, I first try to understand who will use it and what they need to get done, then shape the layout and features around that.",
    "I'm currently deepening my skills in Next.js, Supabase, and Vercel, alongside my experience with Laravel. I enjoy learning by building real projects and improving them step by step.",
  ],
};

export const skills: SkillGroup[] = [
  { title: "Frontend", items: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Next.js"] },
  { title: "Backend", items: ["PHP", "Laravel", "MySQL", "Supabase"] },
  { title: "Tools", items: ["Git", "GitHub", "Vercel", "VS Code"] },
];

// ---------- Experience ----------
// TODO: ganti dengan pengalaman kerja dan pendidikan Anda.
export const workExperience: TimelineEntry[] = [
  {
    period: "Sep 2026 - Jan 2027",
    title: "Web Developer Intern",
    organization: "PT. Baliyoni Saguna",
    description: "Responsible for developing company profile websites using Laravel, Tailwind CSS, and Alpine.js. Successfully delivered a full-featured website with a custom CMS, admin dashboard, and responsive design.",
  },
  {
    period: "Dec 2022 - Apr 2023",
    title: "IT Support Intern",
    organization: "Giga Bali Komputer",
    description: "Executed on-site troubleshooting, data backups, and hardware installations for local businesses and restaurants, resolving technical issues promptly to prevent service disruptions.",
  },
];

export const education: TimelineEntry[] = [
  {
    period: "2024 - present",
    title: "Bachelor of Computer Science",
    organization: "INSTIKI",
    description: "Institut Bisnis dan Teknologi Indonesia, Denpasar. Studying software engineering fundamentals alongside the work above.",
  },
];

// ---------- Contact ----------
export const contact = {
  title: "Have a project in mind?",
  // Dua baris: pisahkan dengan \n.
  text: "Tell me what you're working on.\nI'd be glad to hear about it.",
  button: "Get in Touch",
};

// TODO: ganti "your-username" dengan akun Anda yang sebenarnya.
export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/AnggaHeroic" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/anggadarma" },
  { label: "Instagram", href: "https://www.instagram.com/said.angga.__?" },
];

// ---------- Footer ----------
export const footer = {
  // Tahun hak cipta.
  year: 2026,
};

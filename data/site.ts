// =====================================================================
// Isi website selain proyek. Daftar proyek ada di projects.ts, tipe data di types.ts.
// =====================================================================
import type { NavLink, SkillGroup, SocialLink, TimelineEntry } from "./types";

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
  // Foto di bagian About. Simpan filenya di public/images/profile/.
  // Hapus bagian "photo" ini kalau ingin menampilkan kotak placeholder.
  photo: {
    src: "/images/profile/myphoto.webp",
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
    "My background is in computer networking and hardware, where I got used to tracing a problem step by step until it works. I bring that same habit to building for the web.",
    "I'm currently deepening my skills in Next.js, Supabase, and Vercel, alongside my experience with Laravel. I enjoy learning by building real projects and improving them step by step.",
  ],
};

export const skills: SkillGroup[] = [
  { title: "Frontend", items: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Next.js"] },
  { title: "Backend", items: ["PHP", "Laravel", "MySQL", "Supabase"] },
  { title: "Tools", items: ["Git", "GitHub", "Figma", "Python", "Vercel", "VS Code"] },
];

// ---------- Experience ----------
// TODO: ganti dengan pengalaman kerja dan pendidikan Anda.
export const workExperience: TimelineEntry[] = [
  {
    period: "Sep 2026 - Present",
    title: "Web Developer Intern",
    organization: "PT. Baliyoni Saguna",
    description: "Responsible for developing company profile websites using Laravel, Tailwind CSS, and Alpine.js. Successfully delivered a full-featured website with a custom CMS, admin dashboard, and responsive design.",
  },
  {
    period: "Dec 2022 - Apr 2023",
    title: "IT Support Intern",
    organization: "Giga Bali Komputer",
    description: "Executed on-site troubleshooting, data backups, and hardware installations for client businesses and restaurants, resolving technical issues promptly to prevent service disruptions.",
  },
];

export const education: TimelineEntry[] = [
  {
    period: "2024 - Present",
    title: "Bachelor of Computer Science",
    organization: "INSTIKI",
    description: "Institut Bisnis dan Teknologi Indonesia, Denpasar. Studying software engineering fundamentals and applying them to practical projects.",
  },
  {
    period: "2021 - 2024",
    title: "Computer and Network Engineering",
    organization: "SMK Rekayasa Denpasar",
    description: "Vocational high school focused mainly on computer networking and hardware, with an introduction to web and design basics in the first year.",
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

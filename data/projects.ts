import type { Project } from "./types";

// ---------- Work ----------
// TODO: ganti dengan proyek Anda yang sebenarnya. Satu objek = satu proyek.
// Kolom yang boleh dikosongkan atau dihapus: category, url, image.
//   url   -> kalau diisi, tombol "View project" muncul
//   image -> file di public/images/projects/, misalnya "/images/projects/proyek-satu.png"
//
// Sementara ini proyek ditulis manual di sini. Nanti, saat CMS dan Supabase siap,
// daftar ini diganti dengan hasil getProjects() dari lib/getProjects.ts (sudah disiapkan).
export const projects: Project[] = [
  {
    category: "Fullstack",
    title: "Holding Company Profile",
    description: "A company profile website with a custom CMS for PT. Baliyoni Saguna, the holding company of Baliyoni Group. Admins can manage business lines, galleries, and page content without touching code, preview changes before saving, and review the edit history.",
    tech: ["Laravel", "Tailwind CSS", "Alpine", "MySQL"],
    image: "/images/projects/project1.webp",
  },
  {
    category: "Fullstack",
    title: "Subsidiary Company Profile",
    description: "A company profile website with a custom CMS for PT. Putra Maju Sukses, a subsidiary of Baliyoni Group. Visitors can explore business activities and photo galleries, while admins manage content with section previews, reordering, and an activity log.",
    tech: ["Laravel", "Tailwind CSS", "Alpine", "MySQL"],
    image: "/images/projects/project2.webp",
  },
  // {
  //   category: "Backend",
  //   title: "[Project Three Title]",
  //   description: "[Describe the website, the problem it solves, and your role in building it.]",
  //   tech: ["PHP", "Laravel", "JavaScript"],
  // },
];

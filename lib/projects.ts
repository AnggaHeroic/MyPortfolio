// SEMENTARA TIDAK DIPAKAI. Website saat ini membaca proyek dari data/portfolio.ts.
// File ini disiapkan untuk nanti, saat CMS dan database Supabase sudah jadi.
//
// Cara mengaktifkan kembali:
//  1. Di components/Work.tsx, panggil getProjects() (bungkus dengan <Suspense> dan
//     await connection() dari "next/server", karena data diambil saat halaman dibuka).
//  2. Gunakan hasilnya sebagai pengganti `projects` dari data/portfolio.ts.
import { supabase } from "@/lib/supabase";
import type { Project } from "@/data/portfolio";

// Satu baris dari tabel "projects". Hanya id, title, dan description yang wajib.
// Kolom lain bersifat opsional: kalau belum Anda tambahkan di Supabase, bagian itu disembunyikan.
type ProjectRow = {
  id: number;
  title: string;
  description: string;
  category?: string | null;
  tech_stack?: string | string[] | null; // "Next.js, Tailwind" atau array
  url?: string | null;
  image_url?: string | null; // file di folder public, misalnya "/images/situs-a.png"
};

function toTech(value: ProjectRow["tech_stack"]): string[] {
  if (Array.isArray(value)) return value;
  if (!value) return [];
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

// Membaca proyek dari Supabase dan mengubahnya ke tipe Project milik data/portfolio.ts,
// supaya komponen tidak perlu tahu data berasal dari mana.
export async function getProjects(): Promise<{ projects: Project[]; failed: boolean }> {
  const { data, error } = await supabase.from("projects").select("*").order("id");

  if (error) return { projects: [], failed: true };

  const projects = (data as ProjectRow[]).map((row) => ({
    category: row.category ?? undefined,
    title: row.title,
    description: row.description,
    tech: toTech(row.tech_stack),
    url: row.url ?? undefined,
    image: row.image_url ?? undefined,
  }));

  return { projects, failed: false };
}

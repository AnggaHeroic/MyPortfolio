// Bentuk (tipe) data yang dipakai website.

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

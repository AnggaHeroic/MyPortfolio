import Image from "next/image";
import type { Project } from "@/data/types";

// Satu proyek berupa kartu: baris atas (nomor dan kategori, tautan), judul, deskripsi, dan label
// teknologi (di layar lebar dua kolom: judul dan label di kiri, deskripsi di kanan), lalu tangkapan layar (rasio 2100:995) di area abu-abu.
export default function ProjectItem({ project, index }: { project: Project; index: number }) {
  const number = String(index).padStart(2, "0");
  // next/image hanya dipakai untuk file lokal (alamat diawali "/"); selain itu tampil kotak placeholder.
  const image = project.image?.startsWith("/") ? project.image : null;

  return (
    <article
      data-reveal
      suppressHydrationWarning
      className="group relative border border-line bg-bg after:pointer-events-none after:absolute after:-inset-px after:border after:border-fg after:opacity-0 after:transition-opacity after:duration-300 hover:after:opacity-30 motion-reduce:after:transition-none"
    >
      <div className="flex min-h-14 flex-wrap items-center justify-between gap-x-6 border-b border-line px-5 py-2">
        <p className="text-sm font-semibold text-muted">
          {number}
          {project.category && ` · ${project.category}`}
        </p>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View project: ${project.title}`}
            className="inline-flex min-h-11 items-center text-sm font-semibold text-fg underline underline-offset-[6px]"
          >
            View project
          </a>
        )}
      </div>

      <div className="flex flex-col gap-3 border-b border-line px-5 py-6 lg:grid lg:grid-cols-[2fr_3fr] lg:grid-rows-[auto_1fr] lg:gap-x-10">
        <h3 className="font-heading text-2xl font-bold leading-tight text-fg lg:col-start-1 lg:row-start-1">{project.title}</h3>
        <p className="max-w-[680px] text-body lg:col-start-2 lg:row-span-2 lg:row-start-1">{project.description}</p>
        {project.tech.length > 0 && (
          <ul className="flex flex-wrap content-start gap-2 lg:col-start-1 lg:row-start-2" aria-label="Technologies">
            {project.tech.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="bg-bg-alt p-5">
        <div className="relative aspect-[2100/995] overflow-hidden rounded-sm bg-placeholder">
          {/* Saat kartu di-hover, isi gambar membesar sangat tipis. */}
          <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
            {image ? (
              <Image
                src={image}
                alt={`Screenshot of ${project.title}`}
                fill
                sizes="(min-width: 1200px) 1096px, 100vw"
                className="object-cover object-top"
              />
            ) : (
              <div className="absolute inset-0 grid place-items-center px-6 text-center text-sm font-semibold text-muted">
                Desktop screenshot of {project.title}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

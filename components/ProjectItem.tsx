import Image from "next/image";
import type { Project } from "@/data/portfolio";

// Satu proyek: garis atas tipis, teks di atas, tangkapan layar di bawah (rasio 21:9).
export default function ProjectItem({ project, index }: { project: Project; index: number }) {
  const number = String(index).padStart(2, "0");
  // next/image hanya dipakai untuk file lokal (alamat diawali "/"); selain itu tampil kotak placeholder.
  const image = project.image?.startsWith("/") ? project.image : null;

  return (
    <article className="flex flex-col gap-8 border-t border-line pt-8 first:border-t-0 first:pt-0">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold text-muted">
            {number}
            {project.category && ` · ${project.category}`}
          </p>
          <h3 className="font-heading text-2xl font-bold leading-tight text-ink">
            {project.title}
          </h3>
          <p className="max-w-[680px] text-body">{project.description}</p>
          {project.tech.length > 0 && (
            <ul className="flex flex-wrap gap-2" aria-label="Technologies">
              {project.tech.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>

        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View project: ${project.title}`}
            className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-[6px]"
          >
            View project
          </a>
        )}
      </div>

      <div className="relative aspect-[21/9] overflow-hidden rounded-sm bg-ph-project">
        {image ? (
          <Image
            src={image}
            alt={`Screenshot of ${project.title}`}
            fill
            sizes="(min-width: 1200px) 1136px, 100vw"
            className="object-cover object-top"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center px-6 text-center text-sm font-semibold text-ph-text">
            Desktop screenshot of {project.title}
          </div>
        )}
      </div>
    </article>
  );
}

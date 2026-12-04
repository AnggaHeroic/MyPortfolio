import { education, workExperience } from "@/data/site";
import type { TimelineEntry } from "@/data/types";

// Satu blok: label kecil sebagai judul, lalu kartu berisi daftar entri dengan garis pemisah.
// Dipakai untuk Experience dan Education supaya keduanya memiliki tampilan dan jarak yang sama persis.
function Block({
  id,
  title,
  entries,
  last = false,
}: {
  id: string;
  title: string;
  entries: TimelineEntry[];
  last?: boolean;
}) {
  return (
    <section
      id={id}
      className={`bg-bg pt-8 ${last ? "pb-20 md:pb-28" : "pb-6 md:pb-8"}`}
    >
      <div className="mx-auto max-w-[1200px] px-8">
        <h2
          data-reveal="line"
          suppressHydrationWarning
          className="section-label"
        >
          {title}
        </h2>
        <ul className="mt-10 divide-y divide-line border border-line">
          {entries.map((entry, i) => (
            <li
              key={i}
              data-reveal
              suppressHydrationWarning
              className="grid gap-x-10 gap-y-2 px-5 py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]"
            >
              <div>
                <h3 className="font-heading text-xl font-bold text-fg">
                  {entry.organization}
                </h3>
                <p className="mt-1 flex items-center gap-2 text-sm text-muted">
                  {/* Titik persegi: penanda entri yang masih berjalan. */}
                  {entry.period.endsWith("Present") && (
                    <span aria-hidden="true" className="size-2 bg-fg" />
                  )}
                  {entry.period}
                </p>
              </div>
              <div>
                <p className="font-semibold text-fg">{entry.title}</p>
                <p className="mt-2 text-body">{entry.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Experience() {
  return (
    <>
      <Block id="experience" title="Experience" entries={workExperience} />
      <Block id="education" title="Education" entries={education} last />
    </>
  );
}

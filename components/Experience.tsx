import { education, workExperience, type TimelineEntry } from "@/data/portfolio";

// Satu blok: label kecil sebagai judul, lalu daftar entri. Dipakai untuk Experience dan Education
// supaya keduanya memiliki tampilan dan jarak yang sama persis.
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
      className={`bg-white pt-8 ${last ? "pb-20 md:pb-28" : "pb-6 md:pb-8"}`}
    >
      <div className="mx-auto max-w-[1200px] px-8">
        <h2 className="section-label">{title}</h2>
        <ul className="mt-10 border-t border-line">
          {entries.map((entry, i) => (
            <li
              key={i}
              className="grid gap-x-10 gap-y-2 border-b border-line py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]"
            >
              <div>
                <h3 className="font-heading text-xl font-bold text-ink">{entry.organization}</h3>
                <p className="mt-1 text-sm text-muted">{entry.period}</p>
              </div>
              <div>
                <p className="font-semibold text-ink">{entry.title}</p>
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

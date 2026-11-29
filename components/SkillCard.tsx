import type { SkillGroup } from "@/data/portfolio";

// Satu kartu keahlian: kartu putih polos tanpa garis tepi.
export default function SkillCard({ group }: { group: SkillGroup }) {
  return (
    <div className="flex flex-col gap-4 rounded-sm bg-white p-6">
      <h3 className="font-heading text-base font-bold text-ink">{group.title}</h3>
      <ul className="flex flex-wrap gap-2">
        {group.items.map((item) => (
          <li key={item} className="chip">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

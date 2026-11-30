import type { CSSProperties } from "react";
import type { SkillGroup } from "@/data/portfolio";

// Satu kartu keahlian: kartu putih polos tanpa garis tepi.
export default function SkillCard({ group, index = 0 }: { group: SkillGroup; index?: number }) {
  return (
    <div
      data-reveal
      suppressHydrationWarning
      style={{ "--d": `${index * 90}ms` } as CSSProperties}
      className="flex flex-col gap-4 rounded-sm bg-bg p-6"
    >
      <h3 className="font-heading text-base font-bold text-fg">{group.title}</h3>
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

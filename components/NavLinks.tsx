"use client";

import { useEffect, useState } from "react";
import type { NavLink } from "@/data/types";

// Menu navbar. Menu section yang sedang terlihat diberi garis bawah yang memanjang dari kiri.
// Section ditentukan dari posisi scroll: yang terakhir melewati 35% tinggi layar; di dasar
// halaman, menu terakhir (Contact) yang aktif.
export default function NavLinks({ links }: { links: NavLink[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      let current: string | null = null;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        current = links[links.length - 1].href;
      } else {
        for (const link of links) {
          const section = document.querySelector(link.href);
          if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.35) {
            current = link.href;
          }
        }
      }
      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [links]);

  return (
    <ul className="flex gap-5 text-sm font-medium sm:gap-9 md:col-start-2">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            aria-current={active === link.href ? "location" : undefined}
            className="inline-flex min-h-11 items-center"
          >
            <span className="hover-line">{link.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

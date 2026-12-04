"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const CELL = 56; // sama dengan ukuran kotak .hero-grid di styles/hero.css
const SPREAD_MS = 600; // jarak waktu antara garis pertama dan garis terluar mulai
const CENTER_MS = 300; // lama satu garis memanjang; garis tegak menunggu garis tengah selesai
const REMOVE_MS = 1400; // garis sementara dibuang setelah melebur dengan grid tetap

type Line = { axis: "x" | "y"; pos: number; delay: number };

// Pembukaan hero: garis datar tengah memanjang dari kiri dan kanan sampai tersambung, disusul garis
// datar lain. Setelah garis tengah utuh, garis tegak muncul dari kedua tepi menuju tengah, bergantian: satu
// tumbuh dari atas, berikutnya dari bawah.
// Setelah selesai, grid tetap (.hero-grid::before) mengambil alih. Diam jika reduce motion.
export default function HeroGridDraw() {
  const layer = useRef<HTMLSpanElement>(null);
  const [lines, setLines] = useState<Line[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const build = requestAnimationFrame(() => {
      const el = layer.current;
      if (!el) return;
      const { offsetWidth: width, offsetHeight: height } = el;

      // Posisi garis mengikuti latar grid: tegak berpatokan di tengah, datar dari atas.
      const columns: number[] = [];
      for (let x = ((width - CELL) / 2) % CELL; x < width; x += CELL) columns.push(x);
      const rows: number[] = [];
      for (let y = 0; y < height; y += CELL) rows.push(y);

      const middleRow = rows.reduce((a, b) =>
        Math.abs(b - height / 2) < Math.abs(a - height / 2) ? b : a,
      );
      const maxRow = Math.max(middleRow, height - middleRow);
      const delay = (distance: number, max: number) => Math.round((distance / max) * SPREAD_MS);

      setLines([
        ...rows.map((pos): Line => ({
          axis: "x",
          pos,
          delay: delay(Math.abs(pos - middleRow), maxRow),
        })),
        ...columns.map((pos): Line => ({
          axis: "y",
          pos,
          // Mulai dari tepi kiri dan kanan, bergerak menuju tengah.
          delay: CENTER_MS + Math.round((SPREAD_MS - delay(Math.abs(pos - width / 2), width / 2)) * 0.66),
        })),
      ]);
    });
    const remove = setTimeout(() => setLines([]), REMOVE_MS);

    return () => {
      cancelAnimationFrame(build);
      clearTimeout(remove);
    };
  }, []);

  return (
    <span ref={layer} aria-hidden="true" className="grid-draw">
      {lines.map((line, i) =>
        // Garis datar: dua paruh dari kiri dan kanan. Garis tegak: utuh, selang-seling dari atas
        // (data-half 0) dan bawah (data-half 1).
        (line.axis === "x" ? [0, 1] : [i % 2]).map((half) => (
          <span
            key={`${line.axis}${line.pos}-${half}`}
            className={`grid-draw-${line.axis}`}
            data-half={half}
            style={
              {
                [line.axis === "x" ? "top" : "left"]: line.pos,
                animationDelay: `${line.delay}ms`,
              } as CSSProperties
            }
          />
        )),
      )}
    </span>
  );
}

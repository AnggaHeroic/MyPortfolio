import type { CSSProperties } from "react";
import { hero } from "@/data/site";
import HeroGridBulge from "@/components/sections/hero/HeroGridBulge";
import HeroGridDraw from "@/components/sections/hero/HeroGridDraw";
import HeroGridWave from "@/components/sections/hero/HeroGridWave";
import HeroSpotlight from "@/components/sections/hero/HeroSpotlight";
import RotatingText from "@/components/sections/hero/RotatingText";

export default function Hero() {
  return (
    // Tinggi hero = tinggi layar dikurangi navbar (svh = tinggi layar yang aman di HP),
    // dan isinya diletakkan di tengah secara vertikal.
    <section
      id="home"
      className="hero-grid flex min-h-[calc(100svh-var(--nav-h))] items-center bg-bg text-fg"
    >
      <HeroGridDraw />
      <HeroSpotlight />
      <HeroGridBulge />
      <HeroGridWave />
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-7 px-8 pb-20 pt-16 text-center md:pb-28 md:pt-28">
        <div
          className="hero-frame rise relative max-w-full px-6 py-8 md:px-14 md:py-10"
          style={{ "--i": 0 } as CSSProperties}
        >
          {/* Empat siku dibungkus satu lapisan agar bisa digerakkan bersama. */}
          <div aria-hidden="true" className="focus-corners absolute inset-0">
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 size-6 border-l-2 border-t-2 border-fg"
            />
            <span
              aria-hidden="true"
              className="absolute right-0 top-0 size-6 border-r-2 border-t-2 border-fg"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 size-6 border-b-2 border-l-2 border-fg"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-0 right-0 size-6 border-b-2 border-r-2 border-fg"
            />
          </div>
          <h1 className="max-w-[900px] font-heading text-[clamp(34px,4.6vw,60px)] font-extrabold leading-[1.1] tracking-[-0.035em]">
            <span className="block text-muted">
              {hero.title.muted}
            </span>
            <span className="block">{hero.title.main}</span>
            <span className="mt-2 inline-block bg-fg px-4 pb-1 text-on-fg">
              <RotatingText phrases={hero.title.rotating} final={hero.title.highlight} />
            </span>
          </h1>
        </div>
        <p
          className="rise max-w-[580px] text-[17px] text-body"
          style={{ "--i": 1 } as CSSProperties}
        >
          {hero.intro}
        </p>
        <div
          className="rise flex flex-wrap justify-center gap-3.5"
          style={{ "--i": 2 } as CSSProperties}
        >
          <a href="#work" className="btn btn-light">
            <span className="hover-line">View My Work</span>
          </a>
          <a href="#contact" className="btn btn-outline">
            <span className="hover-line">Let&apos;s Talk</span>
          </a>
        </div>
      </div>
      {/* Garis tipis di dasar hero: memudar ke kedua ujung, pembeda dengan bagian berikutnya. */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-nav-line"
      />
    </section>
  );
}

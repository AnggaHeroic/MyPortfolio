import type { CSSProperties } from "react";
import { hero } from "@/data/portfolio";

export default function Hero() {
  return (
    // Tinggi hero = tinggi layar dikurangi navbar (svh = tinggi layar yang aman di HP),
    // dan isinya diletakkan di tengah secara vertikal.
    <section
      id="home"
      className="on-dark flex min-h-[calc(100svh-var(--nav-h))] items-center bg-accent text-white"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-7 px-8 pb-20 pt-16 text-center md:pb-28 md:pt-28">
        <h1
          className="rise max-w-[900px] text-balance font-heading text-[clamp(36px,4.6vw,60px)] font-extrabold leading-[1.12] tracking-[-0.035em]"
          style={{ "--i": 0 } as CSSProperties}
        >
          {hero.title}
        </h1>
        <p
          className="rise max-w-[580px] text-[17px] text-on-dark-muted"
          style={{ "--i": 1 } as CSSProperties}
        >
          {hero.intro}
        </p>
        <div
          className="rise flex flex-wrap justify-center gap-3.5"
          style={{ "--i": 2 } as CSSProperties}
        >
          <a href="#work" className="btn btn-light">
            View My Work
          </a>
          <a href="#contact" className="btn btn-outline">
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}

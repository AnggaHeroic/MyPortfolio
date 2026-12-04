"use client";

import { useEffect, useRef } from "react";

const READY_MS = 1000; // aktif setelah grid selesai tergambar (hero-grid di styles/hero.css)

// Salinan grid hero yang lebih terang, hanya terlihat di sekitar kursor mouse. Posisi kursor
// dikirim lewat variabel CSS. Tidak aktif untuk sentuhan dan reduce motion.
export default function HeroSpotlight() {
  const layer = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = layer.current;
    const area = el?.parentElement;
    if (!el || !area) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ready = false;
    const timer = setTimeout(() => (ready = true), READY_MS);

    function move(e: PointerEvent) {
      if (!el || !ready || e.pointerType !== "mouse") return;
      const box = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - box.left}px`);
      el.style.setProperty("--y", `${e.clientY - box.top}px`);
      el.dataset.on = "true";
    }
    function leave() {
      delete el?.dataset.on;
    }

    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    return () => {
      clearTimeout(timer);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <span ref={layer} aria-hidden="true" className="grid-spot" />;
}

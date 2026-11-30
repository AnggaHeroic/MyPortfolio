"use client";

import { useEffect } from "react";

// Elemen yang diberi atribut data-reveal muncul pelan (memudar dan naik sedikit) setiap kali masuk
// layar, baik karena di-scroll maupun lewat menu navbar. Saat keluar sepenuhnya dari layar, elemen
// disiapkan lagi untuk muncul berikutnya. Elemen yang sudah terlihat saat halaman dibuka langsung
// tampil tanpa animasi. Gerak dikurangi: tidak melakukan apa-apa, semua elemen langsung tampil.
export default function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (!entry.isIntersecting) {
            el.dataset.revealState = "hidden"; // sudah di luar layar: siap muncul lagi
          } else if (entry.intersectionRatio >= 0.12) {
            el.dataset.revealState = "shown";
          }
        }
      },
      { threshold: [0, 0.12], rootMargin: "0px 0px -6% 0px" },
    );

    for (const el of elements) {
      // Sudah di layar saat halaman dibuka: tampil langsung, tanpa animasi.
      const onScreen = el.getBoundingClientRect().top < window.innerHeight * 0.94;
      el.dataset.revealState = onScreen ? "shown" : "hidden";
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      for (const el of elements) delete el.dataset.revealState;
    };
  }, []);

  return null;
}

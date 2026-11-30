"use client";

import { useEffect, useState } from "react";

// Tombol melayang di pojok kanan bawah. Muncul setelah halaman di-scroll melewati SHOW_AFTER,
// menghilang saat ditekan, dan muncul lagi hanya setelah pengguna scroll turun lagi.
const SHOW_AFTER = 300;

export default function BackToTop() {
  const [scrolled, setScrolled] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    function onScroll() {
      const past = window.scrollY > SHOW_AFTER;
      setScrolled(past);
      // Sudah sampai atas: tombol boleh muncul lagi pada scroll berikutnya.
      if (!past) setDismissed(false);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visible = scrolled && !dismissed;

  return (
    <a
      href="#home"
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={() => setDismissed(true)}
      className={`fixed bottom-6 right-6 z-50 inline-flex size-12 items-center justify-center rounded-full border border-line bg-fg text-on-fg shadow-lg transition-[transform,opacity] duration-300 hover:opacity-85 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-5"
      >
        <path d="m6 15 6-6 6 6" />
      </svg>
    </a>
  );
}

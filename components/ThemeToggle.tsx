"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

// Tema ada di atribut data-theme pada <html>. Komponen ini membacanya lewat MutationObserver.
// Di server nilainya null, jadi ikon baru dirender setelah halaman tampil di browser (tidak ada
// perbedaan HTML server dan browser, dan tidak ada animasi saat halaman dimuat).
function subscribe(notify: () => void) {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const getTheme = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";
const getServerTheme = (): Theme | null => null;

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);

  function toggle() {
    const root = document.documentElement;
    const next: Theme = root.dataset.theme === "dark" ? "light" : "dark";
    // Mulai sekarang perubahan warna dianimasikan (lihat html.theme-ready di globals.css).
    root.classList.add("theme-ready");
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Penyimpanan diblokir: tema tetap berganti, hanya tidak diingat.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={
        theme === null
          ? "Toggle color theme"
          : theme === "dark"
            ? "Switch to light mode"
            : "Switch to dark mode"
      }
      className={`inline-flex size-9 md:size-11 cursor-pointer items-center justify-center rounded-full border border-line bg-transparent text-fg transition-transform duration-150 hover:bg-bg-alt active:scale-[0.94] ${className}`}
    >
      {theme !== null && (
        <>
          <svg {...iconProps} className="theme-icon" data-state={theme === "light" ? "in" : "out"}>
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          </svg>
          <svg {...iconProps} className="theme-icon" data-state={theme === "dark" ? "in" : "out"}>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        </>
      )}
    </button>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

const CLOSE_DELAY = 1200; // menu menutup sekian ms setelah alamat tersalin

const itemClass =
  "block w-full cursor-pointer whitespace-nowrap bg-transparent px-4 py-3 text-left text-xs font-semibold text-contact-fg hover:bg-contact-btn-bg hover:text-contact-btn-fg";

// Ikon email di footer. Diklik: muncul dua pilihan, salin alamat atau buka aplikasi email.
// Menutup lewat klik di luar, tombol Esc, atau setelah memilih.
export default function FooterEmail({ email }: { email: string }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (status !== "copied") return;
    const timer = setTimeout(() => setOpen(false), CLOSE_DELAY);
    return () => clearTimeout(timer);
  }, [status]);

  function toggle() {
    setStatus("idle");
    setOpen((value) => !value);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div
      ref={root}
      className="relative"
      // Fokus keyboard pindah ke luar: tutup menu.
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        onClick={toggle}
        aria-label="Email"
        aria-expanded={open}
        className="group relative inline-flex size-11 cursor-pointer items-center justify-center bg-transparent transition-transform duration-200 hover:-translate-y-0.5 hover:text-contact-fg motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
          className="size-5"
        >
          <path d="M1.5 3.5h21v17h-21zM2 4.5l10 8 10-8" />
        </svg>
        {!open && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-full left-1/2 mb-1 -translate-x-1/2 whitespace-nowrap rounded-[2px] border border-footer-line bg-footer-bg px-2 py-1 text-xs font-semibold text-contact-fg opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
          >
            Email
          </span>
        )}
      </button>

      {open && (
        <div className="absolute bottom-full left-1/2 z-10 mb-1 min-w-[132px] -translate-x-1/2 divide-y divide-footer-line rounded-[2px] border border-footer-line bg-footer-bg text-left">
          <button type="button" onClick={copy} className={itemClass}>
            {status === "copied" ? "Copied" : status === "failed" ? "Copy failed" : "Copy email"}
          </button>
          <a href={`mailto:${email}`} onClick={() => setOpen(false)} className={itemClass}>
            Send email
          </a>
        </div>
      )}

      <span role="status" className="sr-only">
        {open && status === "copied" ? "Email address copied" : ""}
      </span>
    </div>
  );
}

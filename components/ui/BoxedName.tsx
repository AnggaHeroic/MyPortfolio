"use client";

import { useEffect, useRef, useState } from "react";

const START_MS = 1500; // jeda setelah nama terlihat sebelum kotak mulai terbentuk
const TYPE_MS = 40; // jeda antar huruf

// Nama di dalam kalimat: kotak seperti baris ketiga hero terbentuk huruf demi huruf, lalu menetap.
// Nama selalu tebal dan rapat seperti di hero, dengan sedikit ruang kiri-kanan yang tetap ada,
// jadi kalimat tidak bergeser saat kotak muncul.
// Kembali normal hanya setelah nama keluar dari layar. Kotak hanya selebar nama. Diam jika pengguna mengaktifkan reduce motion.
export default function BoxedName({ name }: { name: string }) {
  const [count, setCount] = useState(0); // jumlah karakter yang sudah dilewati ketikan
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let started = false;
    let wait: ReturnType<typeof setTimeout>;
    let typing: ReturnType<typeof setInterval>;

    function stop() {
      clearTimeout(wait);
      clearInterval(typing);
    }

    function start() {
      started = true;
      wait = setTimeout(() => {
        let current = 0;
        typing = setInterval(() => {
          current += 1;
          setCount(current);
          if (current >= name.length) clearInterval(typing);
        }, TYPE_MS);
      }, START_MS);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Mulai saat seluruh nama terlihat; reset saat nama sama sekali tidak terlihat.
        if (entry.intersectionRatio >= 1 && !started) start();
        else if (!entry.isIntersecting) {
          stop();
          started = false;
          setCount(0);
        }
      },
      // 96px di atas tertutup navbar.
      { threshold: [0, 1], rootMargin: "-96px 0px 0px 0px" },
    );
    if (root.current) observer.observe(root.current);

    return () => {
      observer.disconnect();
      stop();
    };
  }, [name]);

  return (
    <span ref={root} className="whitespace-nowrap font-extrabold tracking-[-0.035em]">
      <span className="sr-only">{name}</span>
      <span aria-hidden="true">
        {Array.from(name, (char, i) => (
          <span
            key={i}
            className={`py-0.5 ${i === 0 ? "pl-[0.18em]" : ""} ${
              i === name.length - 1 ? "pr-[0.18em]" : ""
            } ${i < count ? "bg-fg text-bg" : ""}`}
          >
            {char}
          </span>
        ))}
      </span>
    </span>
  );
}

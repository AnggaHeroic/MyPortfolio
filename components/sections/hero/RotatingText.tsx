"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

// Kotak kosong dulu sampai siku hero selesai mengunci (grid 1,1 dtk + siku 2 dtk, lihat
// .focus-corners di styles/hero.css), baru mengetik.
const START_DELAY = 3100;
const TYPE_DELAY = 75; // per huruf saat mengetik
const HOLD_DELAY = 1800; // tahan frasa yang sudah lengkap
const ERASE_DELAY = 40; // per huruf saat menghapus
const GAP_DELAY = 300; // jeda saat kotak kosong, sebelum frasa berikutnya
const CURSOR_HIDE_DELAY = 1500; // kursor hilang sekian ms setelah selesai
const ROUNDS = 1; // frasa diputar sekali, lalu berhenti di frasa akhir

const QUERY = "(prefers-reduced-motion: reduce)";

// Membaca pengaturan "kurangi gerak" perangkat. Di server dianggap tidak aktif.
function useReducedMotion() {
  return useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia(QUERY);
      mq.addEventListener("change", notify);
      return () => mq.removeEventListener("change", notify);
    },
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}

// Isi kotak baris ketiga judul Hero: mengetik dan menghapus frasa bergantian, lalu berhenti di
// `final`. Lebar kotak mengikuti huruf yang tampil; tinggi dikunci satu baris supaya teks di
// bawahnya tidak bergeser. Screen reader hanya membaca `final`.
export default function RotatingText({ phrases, final }: { phrases: string[]; final: string }) {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false); // true saat mengetik atau menghapus (kursor tidak berkedip)
  const [showCursor, setShowCursor] = useState(true);
  const [done, setDone] = useState(false); // true setelah frasa akhir selesai diketik
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const sequence = [...Array.from({ length: ROUNDS }, () => phrases).flat(), final];
    let timer: ReturnType<typeof setTimeout> | undefined;
    const later = (fn: () => void, ms: number) => {
      timer = setTimeout(fn, ms);
    };

    const type = (index: number, n: number) => {
      const phrase = sequence[index];
      setText(phrase.slice(0, n));
      setBusy(true);
      if (n < phrase.length) {
        later(() => type(index, n + 1), TYPE_DELAY);
      } else if (index === sequence.length - 1) {
        setBusy(false);
        setDone(true);
        later(() => setShowCursor(false), CURSOR_HIDE_DELAY);
      } else {
        setBusy(false);
        later(() => erase(index, phrase.length), HOLD_DELAY);
      }
    };

    const erase = (index: number, n: number) => {
      const left = n - 1;
      setText(sequence[index].slice(0, left));
      setBusy(true);
      if (left > 0) {
        later(() => erase(index, left), ERASE_DELAY);
      } else {
        setBusy(false);
        later(() => type(index + 1, 1), GAP_DELAY);
      }
    };

    later(() => type(0, 1), START_DELAY);

    return () => clearTimeout(timer);
  }, [phrases, final, reduced]);

  const shown = reduced ? final : text;
  const cursorVisible = !reduced && showCursor;

  return (
    <>
      <span className="sr-only">{final}</span>
      {/* data-done memicu siku penutup hero (focus-confirm di styles/hero.css). */}
      <span
        aria-hidden="true"
        data-done={done || undefined}
        className="inline-block min-h-[1.1em] whitespace-pre align-top"
      >
        {shown}
        {cursorVisible && (
          <span
            className={`ml-[0.06em] inline-block h-[0.9em] w-[0.07em] bg-current align-[-0.1em] ${
              busy ? "" : "typed-cursor"
            }`}
          />
        )}
      </span>
    </>
  );
}

"use client";

import { useEffect, useRef } from "react";

const CELL = 56; // sama dengan ukuran kotak .hero-grid di styles/hero.css
const LIFT = 26; // tinggi balok di puncak gelombang, dalam px
const GAP = 5; // celah antarbalok di puncak, supaya sisinya tidak tertutup balok sebelah
const REACH = 450; // panjang ekor gelombang di belakang tepi sapuan, dalam px
const LEAN = CELL * 2; // jarak dari tengah hero saat condongnya sudah penuh
// Waktu sapuan tirai (styles/theme.css): lima kolom, kolom tengah lebih dulu, lalu menyusul ke tepi.
const WIPE_MS = 500;
const COLUMN_DELAY = [180, 90, 0, 90, 180];
const END_MS = WIPE_MS + 180;
const FADE_MS = 450; // sisa balok merata setelah sapuan selesai

// cubic-bezier(0.7, 0, 0.2, 1), sama dengan easing sapuan: u (waktu 0..1) menjadi kemajuan 0..1.
function ease(u: number) {
  const [x1, y1, x2, y2] = [0.7, 0, 0.2, 1];
  const at = (s: number, a: number, b: number) =>
    3 * a * s * (1 - s) * (1 - s) + 3 * b * s * s * (1 - s) + s * s * s;
  let low = 0;
  let high = 1;
  for (let i = 0; i < 24; i++) {
    const mid = (low + high) / 2;
    if (at(mid, x1, x2) < u) low = mid;
    else high = mid;
  }
  return at((low + high) / 2, y1, y2);
}

// Warna padat hasil mencampur tint transparan (alpha) di atas warna latar. Dipakai untuk sisi balok
// supaya tidak tembus: garis dan bayangan balok tetangga di belakangnya tidak ikut terlihat.
function solid(background: string, tint: number[], alpha: number) {
  let hex = background.trim().replace("#", "");
  if (hex.length === 3) hex = [...hex].map((c) => c + c).join("");
  const base = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  if (base.some(Number.isNaN)) return `rgba(${tint.join(", ")}, ${alpha})`;
  return `rgb(${base.map((c, i) => Math.round(c + (tint[i] - c) * alpha)).join(", ")})`;
}

// Saat tema diganti, petak grid terangkat menjadi balok di belakang tepi gelombang, lalu kembali
// datar. Gelombang mulai bersamaan dengan tirai, seirama (waktu dan kolom yang sama), dan menempuh
// seluruh tinggi hero: ke gelap turun dari atas hero, ke terang naik dari bawah hero. Sinyal
// mulainya ("theme-wipe") dari ThemeToggle. Selama aktif, seluruh grid digambar di canvas dan grid
// CSS disembunyikan (data-wave). Reduce motion tidak pernah memulai sapuan, jadi tidak ada gelombang.
export default function HeroGridWave() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const area = el?.parentElement;
    const ctx = el?.getContext("2d");
    if (!el || !area || !ctx) return;

    let frame = 0;
    let begin = 0;
    let toDark = true;

    function face(color: string, points: [number, number][]) {
      if (!ctx) return;
      ctx.beginPath();
      points.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p)));
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    }

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      delete area?.dataset.wave;
      if (el && ctx) ctx.clearRect(0, 0, el.width, el.height);
    }

    // Menggambar satu frame. Mengembalikan false jika sudah tidak ada balok tersisa.
    function draw(elapsed: number) {
      if (!el || !ctx) return false;
      const { offsetWidth: width, offsetHeight: height } = el;
      const ratio = window.devicePixelRatio || 1;
      if (el.width !== Math.round(width * ratio) || el.height !== Math.round(height * ratio)) {
        el.width = Math.round(width * ratio);
        el.height = Math.round(height * ratio);
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const style = getComputedStyle(el);
      const line = style.getPropertyValue("--grid-line");
      const background = style.getPropertyValue("--bg");
      const box = el.getBoundingClientRect();
      const viewW = window.innerWidth;
      const left = (((width - CELL) / 2) % CELL) + 0.5;
      // Sisi balok: gelap di tema terang, terang di tema gelap.
      const tint = toDark ? [255, 255, 255] : [0, 0, 0];
      const fade = elapsed > END_MS ? Math.max(0, 1 - (elapsed - END_MS) / FADE_MS) : 1;

      // Grid datar.
      ctx.beginPath();
      for (let x = left; x < width; x += CELL) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0.5; y < height; y += CELL) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.lineWidth = 1;
      ctx.strokeStyle = line;
      ctx.stroke();

      const cells: { x: number; y: number; k: number; dx: number; dy: number }[] = [];
      for (let y = 0.5; y < height; y += CELL) {
        for (let x = left - CELL; x < width; x += CELL) {
          const cx = x + CELL / 2;
          const cy = y + CELL / 2;
          // Kolom tirai tempat petak ini berada (dihitung dari lebar layar).
          const column = Math.max(0, Math.min(4, Math.floor(((box.left + cx) / viewW) * 5)));
          const progress = ease(Math.max(0, Math.min(1, (elapsed - COLUMN_DELAY[column]) / WIPE_MS)));
          // Tepi gelombang menempuh tinggi hero sendiri (bukan tinggi layar), jadi balok paling
          // tinggi selalu berakhir di ujung hero walau hero hanya terlihat sebagian.
          const edge = toDark ? progress * height : height - progress * height;
          // Jarak petak di belakang tepi gelombang (negatif = belum tersapu).
          const behind = toDark ? edge - cy : cy - edge;
          if (behind < -CELL) continue;
          const reach = Math.max(0, behind);
          if (reach >= REACH) continue;
          const k = (1 - reach / REACH) ** 2 * fade;
          if (k < 0.01) continue;
          cells.push({ x, y, k, dx: cx - width / 2, dy: cy - height / 2 });
        }
      }

      // Balok terjauh dari tengah hero digambar dulu: tutup balok yang lebih dekat ke tengah ada di
      // depan dinding balok luarnya, jadi harus menutupinya (bukan sebaliknya).
      cells.sort((first, second) => second.dx ** 2 + second.dy ** 2 - (first.dx ** 2 + first.dy ** 2));
      for (const { x, y, k, dx, dy } of cells) {
        const h = LIFT * k;
        const gap = GAP * k;
        const l = x + gap;
        const u = y + gap;
        const r = x + CELL - gap;
        const b = y + CELL - gap;
        // Tutup balok bergeser menjauhi tengah hero, seperti dilihat dari titik itu.
        const ox = h * Math.max(-1, Math.min(1, dx / LEAN));
        const oy = h * Math.max(-1, Math.min(1, dy / LEAN));
        const tl = l + ox - k;
        const tu = u + oy - k;
        const tr = r + ox + k;
        const tb = b + oy + k;

        const level = solid(background, tint, 0.28 * k);
        const upright = solid(background, tint, 0.16 * k);
        if (oy < 0) face(level, [[l, b], [r, b], [tr, tb], [tl, tb]]);
        else face(level, [[l, u], [r, u], [tr, tu], [tl, tu]]);
        if (ox < 0) face(upright, [[r, u], [r, b], [tr, tb], [tr, tu]]);
        else face(upright, [[l, u], [l, b], [tl, tb], [tl, tu]]);

        face(background, [[tl, tu], [tr, tu], [tr, tb], [tl, tb]]);
        ctx.strokeStyle = line;
        ctx.strokeRect(tl, tu, tr - tl, tb - tu);
        ctx.strokeStyle = `rgba(${tint.join(", ")}, ${0.5 * k})`;
        ctx.strokeRect(tl, tu, tr - tl, tb - tu);
      }
      return elapsed < END_MS + FADE_MS;
    }

    function tick(now: number) {
      frame = 0;
      if (draw(now - begin)) frame = requestAnimationFrame(tick);
      else stop();
    }

    function start(e: Event) {
      if (!area) return;
      toDark = (e as CustomEvent<string>).detail === "dark";
      cancelAnimationFrame(frame);
      begin = performance.now();
      area.dataset.wave = "true";
      frame = requestAnimationFrame(tick);
    }

    window.addEventListener("theme-wipe", start);
    return () => {
      window.removeEventListener("theme-wipe", start);
      stop();
    };
  }, []);

  return <canvas ref={canvas} aria-hidden="true" className="grid-wave" />;
}

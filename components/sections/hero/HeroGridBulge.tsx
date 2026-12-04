"use client";

import { useEffect, useRef } from "react";

const CELL = 56; // sama dengan ukuran kotak .hero-grid di styles/hero.css
const RADIUS = 200; // jari-jari area yang terangkat
const LIFT = 9; // tinggi balok di pusat, dalam px
const GAP = 2; // celah antarbalok di pusat, supaya sisinya tidak tertutup balok sebelah
const LEAN = CELL; // jarak dari kursor saat condongnya sudah penuh
const EASE = 0.18; // kelenturan: bagian jarak ke sasaran yang ditempuh tiap frame
const READY_MS = 1000; // aktif setelah grid selesai tergambar

// Tema terang: petak grid di sekitar kursor mouse terangkat menjadi balok, makin dekat makin
// tinggi. Sisi balok mengikuti posisi kursor: balok condong menjauhinya, seperti dilihat dari atas
// titik itu. Selama aktif, seluruh grid digambar di canvas dan grid CSS disembunyikan (data-bulge).
// Hanya menggambar saat ada gerakan. Tidak aktif untuk sentuhan, tema gelap, dan reduce motion.
export default function HeroGridBulge() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const area = el?.parentElement;
    const ctx = el?.getContext("2d");
    if (!el || !area || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ready = false;
    const timer = setTimeout(() => (ready = true), READY_MS);
    const mouse = { x: 0, y: 0 };
    const spot = { x: 0, y: 0 }; // posisi tonjolan, menyusul mouse
    let power = 0; // 0 = datar, 1 = menonjol penuh
    let target = 0;
    let frame = 0;

    // Bidang segi empat berisi warna (sisi atau tutup balok).
    function face(color: string, points: [number, number][]) {
      if (!ctx) return;
      ctx.beginPath();
      points.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p)));
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    }

    function draw() {
      if (!el || !ctx) return;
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
      // Posisi garis mengikuti latar grid: tegak berpatokan di tengah, datar dari atas.
      const left = (((width - CELL) / 2) % CELL) + 0.5;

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

      const cells: { x: number; y: number; dx: number; dy: number; t: number }[] = [];
      for (let y = 0.5; y < height; y += CELL) {
        for (let x = left - CELL; x < width; x += CELL) {
          const dx = x + CELL / 2 - spot.x;
          const dy = y + CELL / 2 - spot.y;
          const t = (dx * dx + dy * dy) / (RADIUS * RADIUS);
          if (t < 1) cells.push({ x, y, dx, dy, t });
        }
      }
      // Balok terjauh digambar dulu: yang dekat kursor condong ke luar dan menutupinya.
      cells.sort((first, second) => second.t - first.t);

      for (const { x, y, dx, dy, t } of cells) {
        const k = (1 - t) * (1 - t) * power; // 0 di tepi area, 1 tepat di bawah kursor
        const h = LIFT * k;
        const gap = GAP * k;
        // Alas balok: petak grid yang disusutkan sebesar celah.
        const l = x + gap;
        const u = y + gap;
        const r = x + CELL - gap;
        const b = y + CELL - gap;
        // Geseran tutup balok: menjauhi kursor, nol tepat di bawahnya.
        const ox = h * Math.max(-1, Math.min(1, dx / LEAN));
        const oy = h * Math.max(-1, Math.min(1, dy / LEAN));
        // Tutup sedikit membesar karena lebih dekat ke mata.
        const grow = k;
        const tl = l + ox - grow;
        const tu = u + oy - grow;
        const tr = r + ox + grow;
        const tb = b + oy + grow;

        // Sisi yang terlihat berlawanan dengan arah geseran. Sisi atas dan bawah lebih gelap.
        const level = `rgba(0, 0, 0, ${0.46 * k})`;
        const upright = `rgba(0, 0, 0, ${0.3 * k})`;
        if (oy < 0) face(level, [[l, b], [r, b], [tr, tb], [tl, tb]]);
        else face(level, [[l, u], [r, u], [tr, tu], [tl, tu]]);
        if (ox < 0) face(upright, [[r, u], [r, b], [tr, tb], [tr, tu]]);
        else face(upright, [[l, u], [l, b], [tl, tb], [tl, tu]]);

        face(background, [[tl, tu], [tr, tu], [tr, tb], [tl, tb]]);
        ctx.strokeStyle = line;
        ctx.strokeRect(tl, tu, tr - tl, tb - tu);
        ctx.strokeStyle = `rgba(0, 0, 0, ${0.6 * k})`;
        ctx.strokeRect(tl, tu, tr - tl, tb - tu);
      }
    }

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      power = 0;
      target = 0;
      delete area?.dataset.bulge;
    }

    function tick() {
      frame = 0;
      spot.x += (mouse.x - spot.x) * EASE;
      spot.y += (mouse.y - spot.y) * EASE;
      power += (target - power) * EASE;
      if (target === 0 && power < 0.01) return stop();
      draw();
      const moving =
        Math.abs(mouse.x - spot.x) + Math.abs(mouse.y - spot.y) > 0.3 ||
        Math.abs(target - power) > 0.005;
      if (moving) frame = requestAnimationFrame(tick);
    }

    const run = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    function move(e: PointerEvent) {
      if (!el || !area || !ready || e.pointerType !== "mouse") return;
      if (document.documentElement.dataset.theme !== "light") return stop();
      const box = el.getBoundingClientRect();
      mouse.x = e.clientX - box.left;
      mouse.y = e.clientY - box.top;
      // Baru muncul: mulai dari posisi mouse, tidak meluncur dari tempat lama.
      if (power === 0) Object.assign(spot, mouse);
      target = 1;
      area.dataset.bulge = "true";
      run();
    }
    function leave() {
      if (target === 0) return;
      target = 0;
      run();
    }

    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    // Tema diganti saat tonjolan masih ada (misalnya lewat keyboard): langsung kembali datar.
    const themeWatch = new MutationObserver(() => {
      if (document.documentElement.dataset.theme !== "light") stop();
    });
    themeWatch.observe(document.documentElement, { attributeFilter: ["data-theme"] });

    return () => {
      clearTimeout(timer);
      stop();
      themeWatch.disconnect();
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={canvas} aria-hidden="true" className="grid-bulge" />;
}

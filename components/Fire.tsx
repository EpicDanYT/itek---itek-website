"use client";
import { useEffect, useRef } from "react";

// Animation over the hero photo: sparks rising from the charcoal.
// All coordinates are fractions of the square photo (public/food/roast-duck-charcoal.jpg).

// Where sparks start: [x, y] on the coal bed.
const vents = [
  [0.41, 0.85], [0.5, 0.83], [0.58, 0.74], [0.65, 0.76],
  [0.71, 0.68], [0.87, 0.79], [0.15, 0.73], [0.34, 0.8],
  [0.26, 0.93], [0.6, 0.91],
  [0.09, 0.67], [0.18, 0.63], [0.76, 0.58], [0.85, 0.66], [0.55, 0.64], [0.68, 0.61],
];

type Particle = { x: number; y: number; vx: number; vy: number; age: number; life: number; size: number; seed: number };

export default function Fire() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Soft round dots, drawn once and reused.
    const dot = (inner: string, outer: string) => {
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      const g = c.getContext("2d")!;
      const fill = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      fill.addColorStop(0, inner);
      fill.addColorStop(0.35, inner); // solid core, so each spark reads as a dot
      fill.addColorStop(1, outer);
      g.fillStyle = fill;
      g.fillRect(0, 0, 64, 64);
      return c;
    };
    const hot = dot("rgba(255,196,80,1)", "rgba(255,130,20,0)");

    let size = 0;
    const resize = () => {
      size = canvas.clientWidth;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.height = size * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    resize();

    const sparks: Particle[] = [];
    let frame = 0;
    let last = 0;

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = now / 1000;

      if (Math.random() < dt * 24) {
        const [x, y] = vents[Math.floor(Math.random() * vents.length)];
        sparks.push({ x, y, vx: (Math.random() - 0.5) * 0.08, vy: -0.12 - Math.random() * 0.22, age: 0, life: 1.2 + Math.random() * 1.8, size: 0.006 + Math.random() * 0.007, seed: Math.random() * 6 });
      }

      ctx.clearRect(0, 0, size, size);
      ctx.globalCompositeOperation = "lighter";

      const paint = (list: Particle[], shape: (p: Particle, k: number) => void) => {
        for (let i = list.length - 1; i >= 0; i--) {
          const p = list[i];
          p.age += dt;
          if (p.age >= p.life) { list.splice(i, 1); continue; }
          p.x += (p.vx + Math.sin(t * 6 + p.seed) * 0.025) * dt;
          p.y += p.vy * dt;
          shape(p, p.age / p.life);
        }
      };

      paint(sparks, (p, k) => {
        const w = p.size * (1 - k * 0.5) * Math.max(size, 560) * 2.8; // the minimum keeps dots visible on phones
        ctx.globalAlpha = (1 - k) * (0.6 + 0.4 * Math.sin(t * 20 + p.seed * 5));
        ctx.drawImage(hot, p.x * size - w / 2, p.y * size - w / 2, w, w);
      });
    };

    // Run only while the photo is on screen.
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) { last = performance.now(); frame = requestAnimationFrame(draw); }
    });
    seen.observe(canvas);
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(frame); seen.disconnect(); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full mix-blend-screen" />;
}

"use client";
import { useEffect, useRef } from "react";

// Animation over the hero photo: a few sparks rising from the charcoal.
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
    let due = 0;

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const dt = Math.max(0, Math.min((now - last) / 1000, 0.05));
      last = now;
      const t = now / 1000;

      // Only a few sparks at a time, released at uneven intervals.
      due -= dt;
      if (due <= 0) {
        due = 0.05 + Math.random() * 0.2;
        const [x, y] = vents[Math.floor(Math.random() * vents.length)];
        sparks.push({ x, y, vx: (Math.random() - 0.5) * 0.14, vy: -0.2 - Math.random() * 0.25, age: 0, life: 0.9 + Math.random() * 1.6, size: 1.8 + Math.random() * 1.4, seed: Math.random() * 6 });
      }

      ctx.clearRect(0, 0, size, size);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";

      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.age += dt;
        if (p.age >= p.life) { sparks.splice(i, 1); continue; }
        // Hot air pushes each spark around while it slows down.
        p.vx += (Math.sin(t * 5 + p.seed * 3) * 0.22 + Math.sin(t * 11 + p.seed) * 0.12) * dt;
        p.vy *= 1 - 0.35 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        // A short streak along the direction of travel, cooling from yellow to red.
        const k = p.age / p.life;
        const x = p.x * size, y = p.y * size;
        const tailX = x - p.vx * size * 0.1, tailY = y - p.vy * size * 0.1;
        const colour = `255, ${Math.round(210 - 150 * k)}, ${Math.round(120 - 110 * k)}`;
        const trail = ctx.createLinearGradient(x, y, tailX, tailY);
        trail.addColorStop(0, `rgba(${colour}, 1)`);
        trail.addColorStop(1, `rgba(${colour}, 0)`);
        ctx.globalAlpha = Math.min(1, p.age * 8) * Math.min(1, (1 - k) * 1.8) * (0.75 + 0.25 * Math.sin(t * 28 + p.seed * 9));
        ctx.strokeStyle = trail;
        ctx.lineWidth = p.size * (1 - 0.4 * k) * Math.max(size / 400, 1);
        ctx.shadowColor = "rgba(255, 110, 20, 0.9)";
        ctx.shadowBlur = 9;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }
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

"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

// Animation over the hero photo: flickering coals, low flames and rising sparks.
// All coordinates are fractions of the square photo (public/food/roast-duck-charcoal.jpg).

// Outline of the duck. Flames are clipped to everything outside it, so they burn behind the bird.
const duck = [[40,405],[150,330],[300,225],[480,160],[590,30],[750,130],[740,235],[570,285],[545,400],[545,485],[500,488],[478,425],[420,450],[340,500],[285,580],[230,612],[195,590],[255,510],[150,535],[135,470],[55,425]].map(([x, y]) => [x / 786, y / 789]);

// Where flames rise: [x, y of the base, width, height]. The last five sit along the back of the coal bed.
const vents = [
  [0.41, 0.85, 0.042, 0.13], [0.5, 0.83, 0.035, 0.1], [0.58, 0.74, 0.042, 0.15], [0.65, 0.76, 0.035, 0.11],
  [0.71, 0.68, 0.035, 0.14], [0.87, 0.79, 0.03, 0.09], [0.15, 0.73, 0.03, 0.09], [0.34, 0.8, 0.035, 0.11],
  [0.26, 0.93, 0.03, 0.07], [0.6, 0.91, 0.03, 0.07],
  [0.09, 0.67, 0.045, 0.17], [0.18, 0.63, 0.035, 0.13], [0.76, 0.58, 0.045, 0.21], [0.85, 0.66, 0.045, 0.17], [0.55, 0.64, 0.04, 0.2], [0.68, 0.61, 0.04, 0.23],
];

// Flames: tapered shapes above each vent, torn into tongues by noise that scrolls upwards.
const flameShader = `
// Phone GPUs take mediump literally (16-bit), which breaks the noise, so ask for highp where it exists.
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform float time, size, ratio, boost;
uniform vec4 vents[${vents.length}];
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { return 0.55 * noise(p) + 0.3 * noise(p * 2.1) + 0.15 * noise(p * 4.3); }
void main() {
  vec2 uv = vec2(gl_FragCoord.x, size * ratio - gl_FragCoord.y) / (size * ratio);
  float sway = fbm(vec2(uv.x * 14.0, uv.y * 10.0 + time * 2.6)) - 0.5;
  float tear = fbm(vec2(uv.x * 38.0, uv.y * 14.0 + time * 5.0));
  float heat = 0.0;
  for (int i = 0; i < ${vents.length}; i++) {
    vec4 v = vents[i];
    float surge = 0.75 + 0.25 * sin(time * (2.3 + float(i) * 0.37) + float(i) * 2.0);
    float h = (v.y - uv.y) / (v.w * surge * boost);
    if (h < -0.15 || h > 1.3) continue;
    float up = clamp(h, 0.0, 1.0);
    float dx = (uv.x - v.x + sway * 0.09 * up) / (v.z * (0.5 + 0.5 * boost) * (1.0 - 0.75 * up));
    float body = exp(-dx * dx * 1.6) * smoothstep(-0.15, 0.12, h);
    float flame = body * (1.15 - h) + (tear - 0.55) * 1.9 * body;
    heat = max(heat, flame);
  }
  float alpha = smoothstep(0.12, boost > 1.0 ? 0.6 : 0.8, heat);
  vec3 colour = mix(vec3(0.85, 0.16, 0.0), vec3(1.0, 0.55, 0.05), smoothstep(0.25, 0.65, heat));
  colour = mix(colour, vec3(1.0, 0.9, 0.55), smoothstep(0.7, 1.05, heat));
  float strength = boost > 1.0 ? 0.98 : 0.85;
  gl_FragColor = vec4(colour * alpha * strength, alpha * strength);
}`;

const small = (width: number) => width < 450;

function startFlames(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl");
  if (!gl) return null;
  const program = gl.createProgram()!;
  const add = (type: number, source: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  };
  add(gl.VERTEX_SHADER, "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }");
  add(gl.FRAGMENT_SHADER, flameShader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  gl.uniform4fv(gl.getUniformLocation(program, "vents"), vents.flat());
  const time = gl.getUniformLocation(program, "time");
  const size = gl.getUniformLocation(program, "size");
  const ratioAt = gl.getUniformLocation(program, "ratio");
  const boost = gl.getUniformLocation(program, "boost");
  return (seconds: number) => {
    // Flames are soft, so 1.5 canvas pixels per screen point is enough and easy on phones.
    const width = canvas.clientWidth;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    const pixels = Math.round(width * ratio);
    if (canvas.width !== pixels) { canvas.width = canvas.height = pixels; gl.viewport(0, 0, pixels, pixels); }
    gl.uniform1f(ratioAt, pixels / width);
    // The photo is small on phones, so the flames are drawn larger relative to it.
    gl.uniform1f(boost, small(width) ? 2.1 : 1);
    gl.uniform1f(time, seconds % 600);
    gl.uniform1f(size, width);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

// Mask for the area outside the duck, so flames burn behind the bird. The blur keeps the edge soft.
const behindDuck = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><filter id="b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.3"/></filter><path filter="url(#b)" fill-rule="evenodd" d="M-10-10H110V110H-10ZM${duck.map(([x, y]) => `${(x * 100).toFixed(2)} ${(y * 100).toFixed(2)}`).join("L")}Z"/></svg>`,
)}")`;

type Particle = { x: number; y: number; vx: number; vy: number; age: number; life: number; size: number; seed: number };

export default function Fire() {
  const ref = useRef<HTMLCanvasElement>(null);
  const flameRef = useRef<HTMLCanvasElement>(null);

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
      fill.addColorStop(1, outer);
      g.fillStyle = fill;
      g.fillRect(0, 0, 64, 64);
      return c;
    };
    const flames = startFlames(flameRef.current!);
    const hot = dot("rgba(255,214,120,0.9)", "rgba(255,150,30,0)");
    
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

      flames?.(t);
      if (Math.random() < dt * (small(size) ? 22 : 14)) {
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
        const w = p.size * (1 - k * 0.5) * size * (small(size) ? 3.5 : 2);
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

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {[1, 2, 3].map((n) => (
        <Image key={n} src={`/food/glow-${n}.webp`} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className={`glow glow-${n} object-cover`} />
      ))}
      <canvas ref={flameRef} className="absolute inset-0 h-full w-full mix-blend-screen" style={{ maskImage: behindDuck, WebkitMaskImage: behindDuck, maskSize: "100% 100%", WebkitMaskSize: "100% 100%" }} />
      <canvas ref={ref} className="absolute inset-0 h-full w-full mix-blend-screen" />
    </div>
  );
}

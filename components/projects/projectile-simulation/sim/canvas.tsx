"use client";

import { useEffect, useRef } from "react";
import {
  analytic,
  createState,
  Params,
  Sample,
  State,
  step,
  toSample,
} from "../lib/physics/projectile";

interface Props {
  params: Params;
  running: boolean;
  resetKey: number; // bump to restart the simulation
  onSamples: (samples: Sample[]) => void;
  onLanded: () => void;
}

const DT = 1 / 240; // fixed physics step
const SAMPLE_EVERY = 0.02; // sim-seconds between recorded graph points
const EMIT_MS = 66; // throttle React updates to ~15/sec
const PAD = { l: 48, r: 16, t: 16, b: 32 };

// Reads a shadcn CSS variable so the canvas follows light/dark theme.
// Handles both `oklch(...)` (new shadcn) and bare `H S% L%` triplets (older shadcn).
function themeColor(name: string, fallback: string) {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  if (!raw) return fallback;
  return /^[\d.]+(deg)?\s+[\d.]+%\s+[\d.]+%/.test(raw) ? `hsl(${raw})` : raw;
}

function niceStep(rough: number) {
  const pow = 10 ** Math.floor(Math.log10(rough));
  const n = rough / pow;
  return (n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10) * pow;
}

export function SimCanvas({
  params,
  running,
  resetKey,
  onSamples,
  onLanded,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Live values read by the animation loop. Refs, so changing them never restarts the loop.
  const paramsRef = useRef(params);
  const runningRef = useRef(running);
  const callbacksRef = useRef({ onSamples, onLanded });
  const stateRef = useRef<State>(createState(params));
  const samplesRef = useRef<Sample[]>([]);
  const dirtyRef = useRef(false);
  const sizeRef = useRef({ w: 0, h: 0, dpr: 1 });

  useEffect(() => {
    paramsRef.current = params;
  }, [params]);
  useEffect(() => {
    runningRef.current = running;
  }, [running]);
  useEffect(() => {
    callbacksRef.current = { onSamples, onLanded };
  }, [onSamples, onLanded]);

  // Reset: runs after the params effect above, so it sees the newest params.
  useEffect(() => {
    stateRef.current = createState(paramsRef.current);
    samplesRef.current = [toSample(stateRef.current, paramsRef.current)];
    callbacksRef.current.onSamples([...samplesRef.current]);
  }, [resetKey]);

  // Mount-once: resize observer + requestAnimationFrame loop.
  useEffect(() => {
    const canvas = canvasRef.current!;
    const wrap = wrapRef.current!;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const { width, height } = wrap.getBoundingClientRect();
      sizeRef.current = { w: width, h: height, dpr };
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const draw = () => {
      const { w, h, dpr } = sizeRef.current;
      if (!w) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const p = paramsRef.current;
      const a = analytic(p);
      const fg = themeColor("--foreground", "#111");
      const muted = themeColor("--muted-foreground", "#888");
      const border = themeColor("--border", "#ddd");
      const primary = themeColor("--primary", "#2563eb");

      // World -> screen transform (metres -> px, y flipped, equal scale on both axes).
      // No-drag range/height is an upper bound, so the full path always fits.
      const xMax = Math.max(a.range, 1) * 1.05;
      const yMax = Math.max(a.maxHeight, 1) * 1.15;
      const scale = Math.min(
        (w - PAD.l - PAD.r) / xMax,
        (h - PAD.t - PAD.b) / yMax,
      );
      const sx = (x: number) => PAD.l + x * scale;
      const sy = (y: number) => h - PAD.b - y * scale;

      // Grid + axis labels
      const gridStep = niceStep(Math.max(xMax, yMax) / 6);
      const yTop = (h - PAD.t - PAD.b) / scale;
      ctx.font = "11px system-ui, sans-serif";
      ctx.lineWidth = 1;
      ctx.strokeStyle = border;
      ctx.fillStyle = muted;
      ctx.textAlign = "center";
      for (let x = 0; x <= xMax; x += gridStep) {
        ctx.beginPath();
        ctx.moveTo(sx(x), sy(0));
        ctx.lineTo(sx(x), sy(yTop));
        ctx.stroke();
        ctx.fillText(`${+x.toFixed(2)}`, sx(x), h - PAD.b + 16);
      }
      ctx.textAlign = "right";
      for (let y = 0; y <= yTop; y += gridStep) {
        ctx.beginPath();
        ctx.moveTo(sx(0), sy(y));
        ctx.lineTo(w - PAD.r, sy(y));
        ctx.stroke();
        ctx.fillText(`${+y.toFixed(2)}`, PAD.l - 6, sy(y) + 4);
      }
      ctx.strokeStyle = fg;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sx(0), sy(0));
      ctx.lineTo(w - PAD.r, sy(0));
      ctx.stroke();

      // Ghost path: the no-drag trajectory, for comparison
      const rad = (p.angle * Math.PI) / 180;
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = muted;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const t = (a.flightTime * i) / 100;
        const x = p.speed * Math.cos(rad) * t;
        const y =
          p.height + p.speed * Math.sin(rad) * t - 0.5 * p.gravity * t * t;
        if (i === 0) ctx.moveTo(sx(x), sy(y));
        else ctx.lineTo(sx(x), sy(y));
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Trail
      const trail = samplesRef.current;
      ctx.strokeStyle = primary;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      trail.forEach((s, i) => {
        if (i === 0) ctx.moveTo(sx(s.x), sy(s.y));
        else ctx.lineTo(sx(s.x), sy(s.y));
      });
      ctx.stroke();

      // Launcher
      ctx.strokeStyle = fg;
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(sx(0), sy(p.height));
      ctx.lineTo(sx(0) + Math.cos(rad) * 28, sy(p.height) - Math.sin(rad) * 28);
      ctx.stroke();
      ctx.lineCap = "butt";

      // Projectile + velocity vector
      const s = stateRef.current;
      const px = sx(s.x),
        py = sy(s.y);
      const vx = px + s.vx * 0.2 * scale,
        vy = py - s.vy * 0.2 * scale;
      ctx.strokeStyle = primary;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(vx, vy);
      ctx.stroke();
      ctx.fillStyle = primary;
      ctx.beginPath();
      ctx.arc(px, py, 7, 0, Math.PI * 2);
      ctx.fill();
    };

    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let lastEmit = 0;

    const frame = (now: number) => {
      const frameDt = Math.min((now - last) / 1000, 0.05); // cap so background tabs don't explode the sim
      last = now;

      if (runningRef.current && !stateRef.current.landed) {
        acc += frameDt;
        let cur = stateRef.current;
        while (acc >= DT && !cur.landed) {
          cur = step(cur, paramsRef.current, DT);
          acc -= DT;
          const lastT =
            samplesRef.current[samplesRef.current.length - 1]?.t ?? -1;
          if (cur.t - lastT >= SAMPLE_EVERY || cur.landed) {
            samplesRef.current.push(toSample(cur, paramsRef.current));
            dirtyRef.current = true;
          }
        }
        stateRef.current = cur;
        if (cur.landed) {
          acc = 0;
          callbacksRef.current.onSamples([...samplesRef.current]);
          dirtyRef.current = false;
          callbacksRef.current.onLanded();
        }
      }

      if (dirtyRef.current && now - lastEmit > EMIT_MS) {
        callbacksRef.current.onSamples([...samplesRef.current]);
        dirtyRef.current = false;
        lastEmit = now;
      }

      draw();
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div ref={wrapRef} className="h-105 w-full">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

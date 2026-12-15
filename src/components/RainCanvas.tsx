import { useEffect, useRef } from "react";

import { useAnimationFrame } from "motion/react";

type Drop = { x: number; y: number; len: number; speed: number; alpha: number };

const ANGLE = (12 * Math.PI) / 180;
const SIN = Math.sin(ANGLE);
const COS = Math.cos(ANGLE);

type RainCanvasProps = { active: boolean };

/**
 * Very light falling streaks drawn on one canvas (no per-streak DOM nodes).
 * Driven by motion's frame loop; pauses when `active` is false.
 */
export function RainCanvas({ active }: RainCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({
    drops: [] as Array<Drop>,
    w: 0,
    h: 0,
    color: "rgb(255,255,255)",
    frames: 0,
  });

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const parent = canvas.parentElement!;
    const spawn = (initial: boolean): Drop => ({
      x: Math.random() * (stateRef.current.w + stateRef.current.h * SIN),
      y: initial ? Math.random() * stateRef.current.h : -40,
      len: 12 + Math.random() * 22,
      speed: 140 + Math.random() * 220,
      alpha: 0.06 + Math.random() * 0.16,
    });
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
      stateRef.current.w = w;
      stateRef.current.h = h;
      const count = Math.max(16, Math.min(48, Math.round(w / 34)));
      stateRef.current.drops = Array.from({ length: count }, () => spawn(true));
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);
    return () => ro.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !active) return;
    const st = stateRef.current;
    // Re-read the text colour now and then so the streaks follow the light/dark theme.
    if (st.frames++ % 45 === 0) st.color = getComputedStyle(canvas).color;
    ctx.clearRect(0, 0, st.w, st.h);
    ctx.strokeStyle = st.color;
    ctx.lineWidth = 1;
    const dt = Math.min(delta, 50) / 1000;
    for (const d of st.drops) {
      d.y += d.speed * COS * dt;
      d.x -= d.speed * SIN * dt;
      if (d.y - d.len > st.h || d.x < -40) {
        d.x = Math.random() * (st.w + st.h * SIN);
        d.y = -d.len;
        d.speed = 140 + Math.random() * 220;
      }
      ctx.globalAlpha = d.alpha;
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x + SIN * d.len, d.y - COS * d.len);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  });

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full text-foreground"
    />
  );
}

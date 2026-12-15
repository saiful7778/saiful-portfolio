import type { ReactNode } from "react";

import { cn } from "cn";
import { m, useMotionTemplate, useMotionValue } from "motion/react";

type SpotlightProps = { children: ReactNode; className?: string };

/** A soft light that follows the pointer across a card. Touch devices simply see the plain card. */
export function Spotlight({ children, className }: SpotlightProps) {
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);
  const bg = useMotionTemplate`radial-gradient(260px circle at ${mx}px ${my}px, color-mix(in oklab, var(--brand) 14%, transparent), transparent 70%)`;
  return (
    <div
      className={cn("group/spot relative", className)}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      onPointerLeave={() => {
        mx.set(-300);
        my.set(-300);
      }}
    >
      <m.div
        aria-hidden
        style={{ background: bg }}
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
      />
      {children}
    </div>
  );
}

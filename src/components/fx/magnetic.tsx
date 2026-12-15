import { useRef } from "react";
import type { ReactNode } from "react";

import { m, useMotionValue, useSpring } from "motion/react";

import { softSpring } from "#/lib/motion";

type MagneticProps = { children: ReactNode; strength?: number };

export function Magnetic({ children, strength = 0.28 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), softSpring);
  const y = useSpring(useMotionValue(0), softSpring);
  return (
    <m.div
      ref={ref}
      style={{ x, y, display: "inline-block" }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </m.div>
  );
}

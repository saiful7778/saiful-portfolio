import { m, useSpring } from "motion/react";
import type { MotionValue } from "motion/react";

import { useCalm } from "#/hooks/useCalm";
import { softSpring } from "#/lib/motion";

import { Chip } from "./chip";
import { Node } from "./node";

const chips = [
  {
    label: "TypeScript",
    slug: "typescript",
    pos: "top-[8%] -inset-s-[6%]",
    depth: 16,
    delay: 0,
  },
  {
    label: "React",
    slug: "react",
    pos: "top-[34%] -inset-e-[9%]",
    depth: -22,
    delay: 0.7,
  },
  {
    label: "PostgreSQL",
    slug: "postgresql",
    pos: "bottom-[26%] -inset-s-[10%]",
    depth: 26,
    delay: 1.4,
  },
  {
    label: "Cloudflare",
    slug: "cloudflare",
    pos: "bottom-[6%] -inset-e-[2%]",
    depth: -14,
    delay: 2.1,
  },
  {
    label: "Node.js",
    slug: "nodedotjs",
    pos: "-top-[3%] inset-e-[14%]",
    depth: 12,
    delay: 2.8,
  },
] as const;

type OrbitSceneProps = {
  px: MotionValue<number>;
  py: MotionValue<number>;
};

/**
 * Rings turning slowly around the portrait, with small nodes riding them and technology chips
 * floating at different depths. `px`/`py` are the hero's pointer values (-1..1) for parallax.
 */
export function OrbitScene({ px, py }: OrbitSceneProps) {
  const calm = useCalm();
  const sx = useSpring(px, softSpring);
  const sy = useSpring(py, softSpring);
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 hidden sm:block"
    >
      {/* rings: sized from the portrait so the dots sit on the dashed line */}
      <div className="absolute left-1/2 top-1/2 aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2">
        <m.div
          className="absolute inset-0 rounded-full border border-dashed border-brand/25"
          animate={calm ? undefined : { rotate: 360 }}
          transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
        >
          <Node angle={20} />
          <Node angle={200} small />
        </m.div>
      </div>

      {chips.map((c) => (
        <Chip key={c.label} {...c} sx={sx} sy={sy} calm={calm} />
      ))}
    </div>
  );
}

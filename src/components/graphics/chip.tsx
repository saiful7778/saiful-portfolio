import { m, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";

import { TechLogo } from "#/components/ui/tech-logo";

type ChipProps = {
  label: string;
  slug: string;
  pos: string;
  depth: number;
  delay: number;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  calm: boolean;
};

export function Chip({
  label,
  slug,
  pos,
  depth,
  delay,
  sx,
  sy,
  calm,
}: ChipProps) {
  const x = useTransform(sx, [-1, 1], [-depth, depth]);
  const y = useTransform(sy, [-1, 1], [-depth * 0.6, depth * 0.6]);
  return (
    <m.div className={`absolute ${pos}`} style={{ x, y }}>
      <m.span
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1, ...(calm ? {} : { y: [0, -7, 0] }) }}
        transition={{
          opacity: { delay: 1.1 + delay * 0.2, duration: 0.6 },
          scale: {
            delay: 1.1 + delay * 0.2,
            type: "spring",
            stiffness: 260,
            damping: 18,
          },
          y: {
            duration: 5 + delay,
            repeat: Infinity,
            ease: "easeInOut",
            delay,
          },
        }}
        className="inline-flex items-center gap-1.5 rounded-full border bg-card/50 px-3 py-1.5 font-mono text-[11px] text-foreground/80 shadow-sm backdrop-blur-sm"
      >
        <TechLogo slug={slug} className="size-3" />
        {label}
      </m.span>
    </m.div>
  );
}

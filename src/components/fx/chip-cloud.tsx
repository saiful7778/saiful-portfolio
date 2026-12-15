import type { ReactNode } from "react";

import { cn } from "cn";
import { m } from "motion/react";

import { pop, stagger } from "#/lib/motion";

type ChipCloudProps = {
  items: ReadonlyArray<string>;
  render: (item: string) => ReactNode;
  className?: string;
};

export function ChipCloud({ items, render, className }: ChipCloudProps) {
  return (
    <m.div
      className={cn(className)}
      variants={stagger(0.035, 0.05)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      {items.map((it) => (
        <m.span key={it} variants={pop} className="inline-flex">
          {render(it)}
        </m.span>
      ))}
    </m.div>
  );
}

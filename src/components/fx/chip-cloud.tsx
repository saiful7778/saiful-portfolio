import type { ReactNode } from "react";

import { cn } from "cn";
import { m } from "motion/react";

import { pop, stagger } from "#/lib/motion";

type ChipCloudProps<T> = {
  items: ReadonlyArray<T>;
  render: (item: T) => ReactNode;
  className?: string;
  getKey?: (item: T) => string;
};

export function ChipCloud<T>({
  items,
  render,
  className,
  getKey,
}: ChipCloudProps<T>) {
  return (
    <m.div
      className={cn("flex flex-wrap gap-2", className)}
      variants={stagger(0.035, 0.05)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      {items.map((it) => (
        <m.span
          key={getKey ? getKey(it) : (it as string)}
          variants={pop}
          className="inline-flex"
        >
          {render(it)}
        </m.span>
      ))}
    </m.div>
  );
}

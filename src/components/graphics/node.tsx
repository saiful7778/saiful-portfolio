import { cn } from "cn";

type NodeProps = { angle: number; small?: boolean };

export function Node({ angle, small }: NodeProps) {
  // Position on the circle edge: rotate the node's container, then push it out to the edge.
  return (
    <span
      className="absolute inset-0"
      style={{ transform: `rotate(${angle}deg)` }}
    >
      <span
        className={cn(
          "absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand",
          small
            ? "size-1.5 opacity-70"
            : "size-2.5 shadow-[0_0_16px_var(--brand)]"
        )}
      />
    </span>
  );
}

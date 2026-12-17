import { cn } from "cn";

import { TechLogo } from "#/components/ui/tech-logo";

type TechBadgeProps = {
  name: string;
  slug?: string | null;
  className?: string;
  logoClassName?: string;
};

export function TechBadge({
  name,
  slug,
  className,
  logoClassName,
}: TechBadgeProps) {
  return (
    <span
      dir="ltr"
      className={cn(
        "inline-flex py-1.5 items-center gap-1.5 rounded-full bg-secondary px-2.5 text-xs font-medium text-secondary-foreground ring-1 ring-border/50",
        className
      )}
    >
      {slug ? (
        <TechLogo
          slug={slug}
          className={cn("size-4.5 shrink-0", logoClassName)}
        />
      ) : null}
      {name}
    </span>
  );
}

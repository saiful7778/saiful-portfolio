import { lazy, Suspense } from "react";
import type { ComponentProps, ReactNode } from "react";

import { ClientOnly } from "@tanstack/react-router";

import { cn } from "#/lib/utils";

const LottiePlayer = lazy(() => import("./lottie-player"));

type LottiePlayerProps = ComponentProps<typeof LottiePlayer>;

export type LottieGraphicProps = Omit<LottiePlayerProps, "data"> & {
  data: LottiePlayerProps["data"];
  containerClassName?: string;
  fallback?: ReactNode;
};

export function LottieGraphic({
  data,
  containerClassName,
  className,
  fallback = null,
  ...props
}: LottieGraphicProps) {
  return (
    <div className={cn("relative h-24 max-h-24 w-full", containerClassName)}>
      <ClientOnly fallback={fallback}>
        <Suspense fallback={fallback}>
          <LottiePlayer
            {...props}
            data={data}
            className={cn("absolute inset-0 h-full w-full", className)}
          />
        </Suspense>
      </ClientOnly>
    </div>
  );
}

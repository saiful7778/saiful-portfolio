import type { ComponentPropsWithoutRef } from "react";

import { LottieInteractions, lottieInView, LottieLight } from "lottie-react";

import { cn } from "#/lib/utils";

export type LottiePlayerProps = Omit<
  ComponentPropsWithoutRef<typeof LottieLight>,
  "src" | "renderer"
> & {
  data: object;
  playOnVisible?: boolean;
};

export function LottiePlayer({
  data,
  playOnVisible = true,
  autoplay = false,
  loop = true,
  className,
  ...props
}: LottiePlayerProps) {
  const player = (
    <LottieLight
      {...props}
      className={cn("absolute inset-0 h-full w-full", className)}
      src={data}
      autoplay={autoplay}
      loop={loop}
      renderer="svg"
    />
  );

  if (!playOnVisible) return player;

  return (
    <LottieInteractions interactions={[lottieInView()]}>
      {player}
    </LottieInteractions>
  );
}

export default LottiePlayer;

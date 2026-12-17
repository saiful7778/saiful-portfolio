import { LottieInteractions, lottieInView, LottieLight } from "lottie-react";

// Light engine: the icon animations use no expressions or effects, and this
// build avoids lottie-web's eval.
export default function ProjectLottie({ data }: { data: object }) {
  return (
    <LottieInteractions interactions={[lottieInView()]}>
      <LottieLight
        className="absolute inset-0 h-full w-full"
        src={data}
        autoplay={false}
        loop
        renderer="svg"
      />
    </LottieInteractions>
  );
}

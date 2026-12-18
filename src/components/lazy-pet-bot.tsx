import { Component, lazy, Suspense, useState } from "react";
import type { ReactNode } from "react";

// Kept out of this module so three.js stays in its own chunk.
const PetBot = lazy(() => import("#/components/pet-bot"));

// A missing WebGL context makes three.js throw during render, which would take
// the whole route down, so probe first and catch anything that slips through.
function canRender3D() {
  if (matchMedia("(pointer: coarse)").matches) return false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

// Rendered inside <ClientOnly>, so browser-only checks cannot break hydration.
export function LazyPetBot() {
  const [can] = useState(canRender3D);

  if (!can) return null;

  return (
    <Boundary>
      <Suspense fallback={null}>
        <PetBot />
      </Suspense>
    </Boundary>
  );
}

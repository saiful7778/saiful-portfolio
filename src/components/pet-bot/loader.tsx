import { lazy } from "react";

import { WebGLScene } from "#/components/webgl-scene";

// Kept out of this module so three.js stays in its own chunk.
const PetBot = lazy(() => import("."));

// Rendered inside <ClientOnly>, so browser-only checks cannot break hydration.
export function PetBotLoader() {
  return (
    <WebGLScene>
      <PetBot />
    </WebGLScene>
  );
}

import { useEffect, useRef, useState } from "react";

import * as msg from "#paraglide/messages";
import { useGLTF } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { AnimatePresence, m, useMotionValue, useSpring } from "motion/react";
import type { Group } from "three";

const SIZE = 140;
type Mood = "happy" | "curious" | "sleepy" | "excited" | "proud";

function Model({
  dir,
  mood,
}: {
  dir: React.RefObject<{ x: number; y: number }>;
  mood: React.RefObject<Mood>;
}) {
  const groupRef = useRef<Group>(null);
  const { scene } = useGLTF("/models/bot.glb");

  useFrame((state, dt) => {
    const g = groupRef.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const k = Math.min(1, dt * 6);
    const moodNow = mood.current;
    const bob =
      moodNow === "excited"
        ? Math.abs(Math.sin(t * 7)) * 0.12
        : moodNow === "sleepy"
          ? Math.sin(t * 1.2) * 0.02
          : Math.sin(t * (moodNow === "curious" ? 2.8 : 2)) * 0.05;
    const lean =
      moodNow === "curious"
        ? Math.sin(t * 1.6) * 0.18
        : moodNow === "sleepy"
          ? 0.2
          : moodNow === "excited"
            ? Math.sin(t * 8) * 0.08
            : 0;
    const sway = moodNow === "happy" ? Math.sin(t * 3) * 0.08 : 0;

    g.rotation.y += (dir.current.x * 0.9 + sway - g.rotation.y) * k;
    g.rotation.x += (dir.current.y * 0.5 + lean - g.rotation.x) * k;
    g.rotation.z += (sway * 0.6 - g.rotation.z) * k;
    g.position.y = bob;
  });

  return (
    <group ref={groupRef}>
      <primitive object={scene} />
    </group>
  );
}

export default function PetBot() {
  const [enabled, setEnabled] = useState(false);
  const [line, setLine] = useState("");
  const x = useMotionValue(-300);
  const sx = useSpring(x, { stiffness: 50, damping: 16 });
  const dirRef = useRef({ x: 0, y: 0 });
  const moodRef = useRef<Mood>("happy");

  useEffect(() => {
    const off =
      matchMedia("(pointer: coarse)").matches ||
      matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (off) return;

    x.set(window.innerWidth / 2 - SIZE / 2);
    queueMicrotask(() => {
      setEnabled(true);
    });

    const moods: Array<{ mood: Mood; text: () => string; ms: number }> = [
      { mood: "happy", text: msg.pet_bot_greeting, ms: 3000 },
      { mood: "curious", text: msg.pet_bot_curious, ms: 2800 },
      { mood: "excited", text: msg.pet_bot_excited, ms: 2600 },
      { mood: "proud", text: msg.pet_bot_proud, ms: 2800 },
      { mood: "sleepy", text: msg.pet_bot_sleepy, ms: 3200 },
      { mood: "happy", text: msg.pet_bot_happy, ms: 2800 },
    ];
    let i = 0;
    let hide = 0;
    let nextMood = 0;

    const show = () => {
      const item = moods[i % moods.length];
      if (!item) return;
      i += 1;
      moodRef.current = item.mood;
      setLine(item.text());
      window.clearTimeout(hide);
      hide = window.setTimeout(() => setLine(""), item.ms);
    };
    const scheduleMood = () => {
      const item = moods[i % moods.length];
      if (!item) return;
      moodRef.current = item.mood;
      nextMood = window.setTimeout(scheduleMood, 6000 + Math.random() * 3000);
    };

    const intro = window.setTimeout(show, 0);
    const next = window.setInterval(show, 8000);
    nextMood = window.setTimeout(scheduleMood, 4500);

    let raf = 0;
    let last = performance.now();
    let vx = 42;
    let pause = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const maxX = Math.max(0, window.innerWidth - SIZE);
      let nx = x.get();
      const speed =
        moodRef.current === "excited"
          ? 88
          : moodRef.current === "sleepy"
            ? 18
            : 42;
      vx = Math.sign(vx || 1) * speed;

      if (pause > 0) {
        pause -= dt;
        dirRef.current = { x: dirRef.current.x * 0.92, y: 0 };
      } else {
        nx += vx * dt;
        if (nx <= 0) {
          nx = 0;
          vx = Math.abs(vx);
        } else if (nx >= maxX) {
          nx = maxX;
          vx = -Math.abs(vx);
        }
        x.set(nx);
        dirRef.current = { x: Math.sign(vx) * 0.7, y: 0 };
        const pauseChance = moodRef.current === "sleepy" ? 0.6 : 0.25;
        if (Math.random() < dt * pauseChance)
          pause =
            moodRef.current === "sleepy"
              ? 1.6 + Math.random() * 2.2
              : 0.8 + Math.random() * 1.6;
        if (Math.random() < dt * 0.08) vx *= -1;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(intro);
      window.clearInterval(next);
      window.clearTimeout(nextMood);
      window.clearTimeout(hide);
    };
  }, [x]);

  if (!enabled) return null;

  return (
    <m.div
      aria-hidden
      className="pointer-events-none fixed bottom-0 left-0 z-50"
      style={{ x: sx, width: SIZE, height: SIZE }}
    >
      <AnimatePresence>
        {line ? (
          <m.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            className="absolute top-0 left-1/2 w-max max-w-48 -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border/60 bg-background/95 px-3 py-2 text-xs text-foreground shadow-md backdrop-blur-sm"
          >
            {line}
          </m.div>
        ) : null}
      </AnimatePresence>
      <Canvas
        camera={{ position: [0, 0, 3], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[2, 3, 4]} intensity={1.5} />
        <Model dir={dirRef} mood={moodRef} />
      </Canvas>
    </m.div>
  );
}

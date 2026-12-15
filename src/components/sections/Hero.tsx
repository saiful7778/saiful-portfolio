import { useRef } from "react";
import type { PointerEvent } from "react";

import * as msg from "#paraglide/messages";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import {
  m,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

import profileImage from "#/assets/images/saiful.jpg";
import { Button } from "#/components/ui/button";
import { rise, softSpring } from "#/lib/motion";

import { Aurora } from "../fx/aurora";
import { DotGrid } from "../fx/dot-grid";
import { Magnetic } from "../fx/magnetic";
import { OrbitScene } from "../graphics/orbit-scene";
import { RainCanvas } from "../RainCanvas";
import { WordRotate } from "../ui/text-animate";

/**
 * Three-column hero: role heading and buttons (left), portrait (centre), statements (right).
 * Motion: staggered entrance, role heading that swaps with a masked slide, a floating portrait
 * with soft pointer parallax, and a light canvas of falling streaks.
 */
export function Hero() {
  const heroRoles = [msg.hero_role_1(), msg.hero_role_2(), msg.hero_role_3()];
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const visible = useInView(ref, { amount: 0.15 });

  // Soft pointer parallax for the portrait.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, softSpring);
  const sy = useSpring(py, softSpring);
  const x = useTransform(sx, [-1, 1], [-12, 12]);
  const y = useTransform(sy, [-1, 1], [-8, 8]);
  function onPointerMove(e: PointerEvent) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    px.set(((e.clientX - r.left) / r.width) * 2 - 1);
    py.set(((e.clientY - r.top) / r.height) * 2 - 1);
  }

  return (
    <section
      ref={ref}
      id="home"
      onPointerMove={onPointerMove}
      className="relative isolate flex min-h-svh items-center overflow-hidden pb-16 pt-28 lg:pt-24"
    >
      {!reduce && <RainCanvas active={visible} />}
      <Aurora />
      <DotGrid />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_50%_at_50%_48%,color-mix(in_oklab,var(--brand)_13%,transparent),transparent_70%)]"
      />

      <m.div
        initial="hidden"
        animate="show"
        className="mx-auto grid w-full max-w-336 items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-10 xl:gap-16"
      >
        {/* Left: role heading + buttons */}
        <div className="order-1 lg:ps-8 xl:ps-14">
          <h1 className="text-2xl font-semibold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
            <span className="sr-only">{`${msg.name()}, `}</span>
            <m.span
              variants={rise}
              custom={0.15}
              className="relative block min-h-[3.3em] overflow-hidden pb-[0.12em] sm:min-h-[2.3em] lg:min-h-[3.4em]"
            >
              <WordRotate
                words={heroRoles}
                duration={3400}
                paused={reduce || !visible}
                mode="popLayout"
                initial={false}
                className="block text-balance"
                motionProps={{
                  initial: { y: "105%", opacity: 0 },
                  animate: { y: 0, opacity: 1, transition: { duration: 0.7 } },
                  exit: {
                    y: "-105%",
                    opacity: 0,
                    transition: { duration: 0.45 },
                  },
                }}
              />
            </m.span>
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-2">
            <m.div variants={rise} custom={0.5}>
              <Button
                variant="ghost"
                size="lg"
                nativeButton={false}
                className="rounded-full h-11 px-6"
                render={<Link to="/about" />}
              >
                {msg.hero_secondary_cta_label()}
              </Button>
            </m.div>
            <m.div variants={rise} custom={0.6}>
              <Magnetic>
                <Button
                  variant="glow"
                  size="lg"
                  nativeButton={false}
                  className="rounded-full h-11 px-6"
                  render={<Link to="/" hash="work" />}
                >
                  {msg.hero_primary_cta_label()}
                  <ArrowUpRight className="rtl:-scale-x-100" />
                </Button>
              </Magnetic>
            </m.div>
          </div>

          <m.p
            variants={rise}
            custom={1.2}
            className="mt-8 hidden items-center gap-2 text-[13px] text-muted-foreground lg:flex"
          >
            <m.span
              aria-hidden
              className="h-2 w-2 rounded-full bg-brand"
              animate={{ opacity: [1, 0.35, 1] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            {msg.hero_availability()}
          </m.p>
        </div>

        {/* Centre: portrait */}
        <m.div
          variants={rise}
          custom={0.35}
          className="order-2 mx-auto w-[min(68vw,300px)] lg:w-85 xl:w-95"
        >
          <m.div style={{ x, y }}>
            <m.div
              className="relative"
              animate={reduce ? undefined : { y: [0, -9, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="portrait-mask relative aspect-4/5 overflow-hidden rounded-t-[999px] border border-b-0 bg-card">
                <img
                  src={profileImage}
                  alt={msg.about_avatar_alt({ name: msg.name() })}
                  width={640}
                  height={640}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <OrbitScene px={px} py={py} />
            </m.div>
          </m.div>
        </m.div>

        {/* Right: statements */}
        <div className="order-3 max-w-md space-y-4 lg:pe-8">
          <m.p variants={rise} custom={0.7} className="text-base font-medium">
            {msg.hero_statement_1()}
          </m.p>
          <m.p
            variants={rise}
            custom={0.8}
            className="text-lg text-muted-foreground text-pretty"
          >
            {msg.hero_statement_2()}
          </m.p>
          <m.p
            variants={rise}
            custom={0.9}
            className="text-base leading-relaxed text-muted-foreground text-pretty"
          >
            {msg.hero_statement_3()}
          </m.p>
          <m.p
            variants={rise}
            custom={1.1}
            className="flex items-center gap-2 pt-2 text-[13px] text-muted-foreground lg:hidden"
          >
            <m.span
              aria-hidden
              className="h-2 w-2 rounded-full bg-brand"
              animate={{ opacity: [1, 0.35, 1] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            {msg.hero_availability()}
          </m.p>
        </div>
      </m.div>
    </section>
  );
}

import { useEffect, useState } from "react";

import * as msg from "#paraglide/messages";
import { createFileRoute } from "@tanstack/react-router";
import { inView, m } from "motion/react";

import { Hero } from "#/components/sections/Hero";
import { Marquee } from "#/components/ui/marquee";
import { TechLogo } from "#/components/ui/tech-logo";
import { pageMetadata } from "#/lib/build-metadata";
import { isRtl } from "#/lib/i18n";
import { webPageJsonLD } from "#/lib/json-ld";
import { spring } from "#/lib/motion";

export const Route = createFileRoute("/_publicLayout/")({
  head: ({ match }) =>
    pageMetadata({
      title: {
        absolute: msg.index_title(),
      },
      alternates: { canonical: match.pathname },
      jsonLd: webPageJsonLD({
        pathname: match.pathname,
        name: msg.index_title(),
        description: msg.description(),
      }),
    }),
  component: Home,
});

const items = [
  { name: "TypeScript", slug: "typescript" },
  { name: "React", slug: "react" },
  { name: "TanStack Start", slug: "tanstack" },
  { name: "Next.js", slug: "nextdotjs" },
  { name: "Node.js", slug: "nodedotjs" },
  { name: "Hono", slug: "hono" },
  { name: "Express.js", slug: "express" },
  { name: "PostgreSQL", slug: "postgresql" },
  { name: "Prisma", slug: "prisma" },
  { name: "Drizzle", slug: "drizzle" },
  { name: "Redis", slug: "redis" },
  { name: "Docker", slug: "docker" },
  { name: "Cloudflare", slug: "cloudflare" },
  { name: "GitHub Actions", slug: "githubactions" },
  { name: "Tailwind CSS", slug: "tailwindcss" },
  { name: "shadcn/ui", slug: "shadcnui" },
  { name: "Better Auth", slug: "betterauth" },
  { name: "Vitest", slug: "vitest" },
];

function Home() {
  return (
    <>
      <SectionTicks />
      <Hero />
      <div
        role="region"
        aria-label={msg.marquee_label()}
        className="border-y bg-card/40 mask-[linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
      >
        <Marquee
          dir="ltr"
          pauseOnHover
          reverse={isRtl()}
          className="py-5 [--gap:0.75rem]"
        >
          {items.map((it) => (
            <span
              key={it.name}
              dir="ltr"
              className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 font-mono text-[13px] text-muted-foreground transition-colors hover:border-brand/50 hover:text-foreground"
            >
              <TechLogo slug={it.slug} className="size-3.5" />
              {it.name}
            </span>
          ))}
        </Marquee>
      </div>
    </>
  );
}

const sections = [
  { id: "home", label: () => msg.tick_intro(), w: 30 },
  { id: "work", label: () => msg.tick_work(), w: 24 },
  { id: "help", label: () => msg.tick_services(), w: 19 },
  { id: "process", label: () => msg.tick_process(), w: 15 },
  { id: "principles", label: () => msg.tick_principles(), w: 12 },
  { id: "stack-snapshot", label: () => msg.tick_stack(), w: 9 },
] as const;

function SectionTicks() {
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const stops = sections.map((s) => {
      const el = document.getElementById(s.id);
      if (!el) return () => {};
      return inView(
        el,
        () => {
          setActive(s.id);
        },
        { margin: "-45% 0px -50% 0px" }
      );
    });
    return () => stops.forEach((stop) => stop());
  }, []);

  return (
    <m.nav
      aria-label={msg.ticks_label()}
      initial={{ opacity: 0, x: isRtl() ? 16 : -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.2, duration: 0.8 }}
      className="fixed inset-s-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-4 xl:flex 2xl:inset-s-8"
    >
      {sections.map((s) => {
        const on = s.id === active;
        const label = s.label();
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="group flex h-4 items-center gap-3"
            aria-label={msg.tick_go({ label })}
            aria-current={on ? "true" : undefined}
          >
            <m.span
              className="block h-px bg-foreground"
              initial={false}
              animate={{ width: on ? 44 : s.w, opacity: on ? 1 : 0.4 }}
              transition={spring}
            />
            <span className="pointer-events-none text-xs text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
              {label}
            </span>
          </a>
        );
      })}
    </m.nav>
  );
}

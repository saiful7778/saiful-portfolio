import { useRef } from "react";

import * as msg from "#paraglide/messages";
import { ClientOnly, createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Layers,
  MessagesSquare,
  Package,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  m,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

import profileImage from "#/assets/images/saiful.jpg";
import { Aurora } from "#/components/fx/aurora";
import { ChipCloud } from "#/components/fx/chip-cloud";
import { DotGrid } from "#/components/fx/dot-grid";
import { DrawX } from "#/components/fx/draw";
import { Magnetic } from "#/components/fx/magnetic";
import { Spotlight } from "#/components/fx/spotlight";
import { ArchitectureDiagram } from "#/components/graphics/architecture-diagram";
import { OrbitScene } from "#/components/graphics/orbit-scene";
import { LottieGraphic } from "#/components/lottie-graphic";
import { Reveal } from "#/components/motion/reveal";
import ParticleRays from "#/components/ParticleRays";
import { PetBotLoader } from "#/components/pet-bot/loader";
import { Section } from "#/components/Section";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Marquee } from "#/components/ui/marquee";
import {
  ScrollSpy,
  ScrollSpyAnchor,
  ScrollSpyLink,
} from "#/components/ui/scroll-spy";
import { Separator } from "#/components/ui/separator";
import { TechBadge } from "#/components/ui/tech-badge";
import { TechLogo } from "#/components/ui/tech-logo";
import { WordRotate } from "#/components/ui/text-animate";
import { FACTS } from "#/constant/contents/fact";
import { PATHS } from "#/constant/contents/path";
import { PRINCIPLES } from "#/constant/contents/principles";
import { SERVICES } from "#/constant/contents/services";
import { WORK_PROCESSES } from "#/constant/contents/work";
import { ProjectCard } from "#/features/project/components/ProjectCard";
import { pageMetadata } from "#/lib/build-metadata";
import { isRtl } from "#/lib/i18n";
import { webPageJsonLD } from "#/lib/json-ld";
import { softSpring } from "#/lib/motion";
import { orpcTQClient } from "#/oRPC/orpc";

export const Route = createFileRoute("/_publicLayout/")({
  loader: async ({ context: { queryClient } }) => {
    const [caseStudies, projects] = await Promise.all([
      queryClient.query(
        orpcTQClient.caseStudy.list.queryOptions({
          input: { limit: 6, filter: { featured: true } },
          select: ({ data }) => data.data,
        })
      ),
      queryClient.query(
        orpcTQClient.project.list.queryOptions({
          input: { limit: 3, filter: { featured: true } },
          select: ({ data }) => data.data,
        })
      ),
    ]);
    return { caseStudies, projects };
  },
  head: ({ match }) =>
    pageMetadata({
      title: {
        absolute: msg.home_page_title(),
      },
      alternates: { canonical: match.pathname },
      jsonLd: webPageJsonLD({
        pathname: match.pathname,
        name: msg.home_page_title(),
        description: msg.site_description(),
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
      <TechMarquee />
      <Facts />
      <Paths />
      <Work />
      <CaseStudiesPreview />
      <Architecture />
      <Help />
      <Process />
      <Principles />
      <Snapshot />
      <FinalCta />
      <ClientOnly>
        <PetBotLoader />
      </ClientOnly>
    </>
  );
}

const sections = [
  { id: "home", label: () => msg.home_tick_intro(), w: 30 },
  { id: "work", label: () => msg.nav_work(), w: 24 },
  { id: "case-studies", label: () => msg.nav_case_studies(), w: 21 },
  { id: "help", label: () => msg.nav_services(), w: 19 },
  { id: "process", label: () => msg.home_tick_process(), w: 15 },
  { id: "principles", label: () => msg.section_principles(), w: 12 },
  { id: "stack-snapshot", label: () => msg.nav_stack(), w: 9 },
] as const;

function SectionTicks() {
  return (
    <ScrollSpy
      defaultValue="home"
      rootMargin="-45% 0px -50% 0px"
      threshold={0}
      orientation="vertical"
      render={
        <m.nav
          aria-label={msg.home_ticks_label()}
          initial={{ opacity: 0, x: isRtl() ? 16 : -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        />
      }
      className="fixed inset-s-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-4 xl:flex 2xl:inset-s-8"
    >
      {sections.map((s) => (
        <ScrollSpyAnchor key={s.id} value={s.id} />
      ))}
      {sections.map((s) => {
        const label = s.label();
        return (
          <ScrollSpyLink
            key={s.id}
            value={s.id}
            aria-label={msg.home_tick_go({ label })}
            className="group flex h-4 items-center gap-3 rounded-none bg-transparent p-0 text-inherit hover:bg-transparent data-[state=active]:bg-transparent"
          >
            <span
              className="block h-px bg-foreground opacity-40 transition-[width,opacity] duration-300 w-(--tick-w) group-data-[state=active]:w-11 group-data-[state=active]:opacity-100"
              style={{ "--tick-w": `${s.w}px` } as React.CSSProperties}
            />
            <span className="pointer-events-none text-xs text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
              {label}
            </span>
          </ScrollSpyLink>
        );
      })}
    </ScrollSpy>
  );
}

function Hero() {
  const heroRoles = [
    msg.home_hero_role_1(),
    msg.home_hero_role_2(),
    msg.home_hero_role_3(),
  ];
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

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    px.set(((e.clientX - r.left) / r.width) * 2 - 1);
    py.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  return (
    <section
      ref={ref}
      id="home"
      onPointerMove={onPointerMove}
      className="relative isolate flex min-h-svh items-center overflow-hidden pb-16 pt-28 lg:pt-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
      >
        <ParticleRays
          color="#0d9488"
          particleColor="#5eead4"
          angle={24}
          spread={2}
          particleCount={3500}
          sparkle={1}
          rippleStrength={1}
          intro={true}
          intensity={0.9}
          length={1.35}
          originX={0.23}
          rayCount={22}
          particleSize={1.7}
          speed={0.7}
        />
      </div>
      <Aurora />
      <DotGrid />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_50%_at_50%_48%,color-mix(in_oklab,var(--brand)_13%,transparent),transparent_70%)]"
      />

      <div className="mx-auto grid w-full max-w-336 items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-10 xl:gap-16">
        {/* Left: role heading + buttons */}
        <div className="order-1 lg:ps-8 xl:ps-14">
          <h1 className="text-2xl font-semibold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
            <span className="sr-only">{`${msg.site_name()}, `}</span>
            <m.span className="animate-in fade-in slide-in-from-bottom-7 duration-800 ease-brand fill-mode-both delay-150 relative block min-h-[3.3em] overflow-hidden pb-[0.12em] sm:min-h-[2.3em] lg:min-h-[3.4em]">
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
            <div className="animate-in fade-in slide-in-from-bottom-7 duration-800 ease-brand fill-mode-both delay-500">
              <Button
                variant="ghost"
                size="lg"
                nativeButton={false}
                className="rounded-full h-11 px-6"
                render={<Link to="/about" />}
              >
                {msg.action_about_me()}
              </Button>
            </div>
            <div className="animate-in fade-in slide-in-from-bottom-7 duration-800 ease-brand fill-mode-both delay-600">
              <Magnetic>
                <Button
                  variant="glow"
                  size="lg"
                  nativeButton={false}
                  className="rounded-full h-11 px-6"
                  render={<Link to="/" hash="work" />}
                >
                  {msg.action_see_work()}
                  <ArrowUpRight className="rtl:-scale-x-100" />
                </Button>
              </Magnetic>
            </div>
          </div>

          <m.p className="animate-in fade-in slide-in-from-bottom-7 duration-800 ease-brand fill-mode-both delay-1200 mt-8 hidden items-center gap-2 text-xs text-muted-foreground lg:flex">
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
            {msg.home_hero_availability()}
          </m.p>
        </div>

        {/* Centre: portrait */}
        <div className="animate-in fade-in slide-in-from-bottom-7 duration-800 ease-brand fill-mode-both delay-350 order-2 mx-auto w-[min(68vw,300px)] lg:w-85 xl:w-95">
          <m.div style={{ x, y }}>
            <m.div
              className="relative"
              animate={reduce ? undefined : { y: [0, -9, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="portrait-mask relative aspect-4/5 overflow-hidden rounded-t-[999px] border border-b-0 bg-card">
                <img
                  src={profileImage}
                  alt={msg.common_avatar_alt({ name: msg.site_name() })}
                  width={640}
                  height={640}
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <OrbitScene px={px} py={py} />
            </m.div>
          </m.div>
        </div>

        {/* Right: statements */}
        <div className="order-3 max-w-md space-y-4 lg:pe-8">
          <m.p className="animate-in fade-in slide-in-from-bottom-7 duration-800 ease-brand fill-mode-both delay-700 text-base font-medium">
            {msg.home_hero_statement_1()}
          </m.p>
          <m.p className="animate-in fade-in slide-in-from-bottom-7 duration-800 ease-brand fill-mode-both delay-800 text-lg text-muted-foreground text-pretty">
            {msg.home_hero_statement_2()}
          </m.p>
          <m.p className="animate-in fade-in slide-in-from-bottom-7 duration-800 ease-brand fill-mode-both delay-900 text-base leading-relaxed text-muted-foreground text-pretty">
            {msg.home_hero_statement_3()}
          </m.p>
          <m.p className="animate-in fade-in slide-in-from-bottom-7 duration-800 ease-brand fill-mode-both delay-1100 flex items-center gap-2 pt-2 text-xs text-muted-foreground lg:hidden">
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
            {msg.home_hero_availability()}
          </m.p>
        </div>
      </div>
    </section>
  );
}

function TechMarquee() {
  return (
    <div
      role="region"
      aria-label={msg.home_marquee_label()}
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
            className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-brand/50 hover:text-foreground"
          >
            <TechLogo slug={it.slug} className="size-3.5" />
            {it.name}
          </span>
        ))}
      </Marquee>
    </div>
  );
}

const factIcons: Array<LucideIcon> = [Clock, Package, Layers, MessagesSquare];

function Facts() {
  return (
    <section aria-label={msg.home_fact_heading()} className="bg-card/50">
      <dl className="wrap grid grid-cols-2 gap-px lg:grid-cols-4">
        {FACTS().map((f, i) => {
          const Icon = factIcons[i] ?? Layers;
          return (
            <Reveal key={f.title} delay={i * 80} className="group py-8 pe-4">
              <m.span
                aria-hidden
                className="mb-4 flex size-9 items-center justify-center rounded-full bg-brand/10 text-brand ring-1 ring-brand/20"
                whileHover={{ scale: 1.12, rotate: -6 }}
              >
                <Icon size={17} strokeWidth={1.75} />
              </m.span>
              <dt className="text-2xl font-semibold tracking-tight">
                {f.title}
              </dt>
              <dd className="mt-1 text-sm text-muted-foreground text-pretty">
                {f.body}
              </dd>
            </Reveal>
          );
        })}
      </dl>
    </section>
  );
}

function SeeMoreLink({
  to,
  children,
}: {
  to: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand"
    >
      <span className="underline-offset-4 group-hover:underline">
        {children}
      </span>
      <ArrowRight
        aria-hidden
        className="size-3.5 transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
      />
    </Link>
  );
}

function Paths() {
  return (
    <Section eyebrow={msg.home_paths_eyebrow()} title={msg.home_paths_title()}>
      <div className="grid gap-5 md:grid-cols-2">
        {PATHS().map((p, i) => (
          <Reveal key={p.id} delay={i * 90}>
            <Spotlight className="h-full rounded-2xl">
              <Card className="h-full gap-0 p-7">
                <p className="eyebrow">{p.eyebrow}</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-balance">
                  {p.title}
                </h3>
                <p className="my-3 text-sm text-muted-foreground text-pretty">
                  {p.body}
                </p>
                <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2">
                  {p.links.map((l) => (
                    <SeeMoreLink key={l.to} to={l.to}>
                      {l.label}
                    </SeeMoreLink>
                  ))}
                </div>
              </Card>
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Work() {
  const { projects } = Route.useLoaderData();
  return (
    <Section
      id="work"
      eyebrow={msg.nav_work()}
      title={msg.home_work_title()}
      action={<SeeMoreLink to="/works">{msg.home_work_all()}</SeeMoreLink>}
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 90}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-6">
        <p className="max-w-2xl mx-auto text-center text-sm text-muted-foreground">
          {msg.home_work_note()}
        </p>
      </Reveal>
    </Section>
  );
}

function CaseStudiesPreview() {
  const { caseStudies } = Route.useLoaderData();
  return (
    <Section
      id="case-studies"
      eyebrow={msg.nav_case_studies()}
      title={msg.home_case_studies_heading()}
      className="border-t"
      action={
        <SeeMoreLink to="/case-studies">
          {msg.home_case_studies_all()}
        </SeeMoreLink>
      }
    >
      <Reveal className="mb-6">
        <p className="max-w-2xl text-sm text-muted-foreground">
          {msg.home_case_studies_note()}
        </p>
      </Reveal>
      <div className="grid gap-5 lg:grid-cols-3">
        {caseStudies.map((c, i) => (
          <Reveal key={c.slug} delay={i * 90} className="h-full">
            <Link
              to="/case-studies/$slug"
              params={{ slug: c.slug }}
              className="group block h-full rounded-2xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <m.div
                className="h-full"
                whileHover={{ y: -4 }}
                transition={softSpring}
              >
                <Spotlight className="h-full rounded-2xl">
                  <Card className="h-full gap-0 p-6 transition-colors duration-200 group-hover:border-foreground/60">
                    <LottieGraphic data={c.lottieIconData} />
                    <p className="eyebrow">{c.category}</p>
                    <h3 className="mt-3 text-lg font-semibold tracking-tight text-balance">
                      {c.title}
                    </h3>
                    <p className="mt-3 text-sm text-muted-foreground text-pretty">
                      {c.summary}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-brand">
                      {msg.case_study_read()}
                      <ArrowRight
                        aria-hidden
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                      />
                    </span>
                  </Card>
                </Spotlight>
              </m.div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Architecture() {
  return (
    <Section
      eyebrow={msg.home_arch_eyebrow()}
      title={msg.home_arch_title()}
      className="border-t"
      action={
        <Link
          to="/works/$wordSlug"
          params={{ wordSlug: "business-data-dashboard" }}
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand"
        >
          <span className="underline-offset-4 group-hover:underline">
            {msg.home_arch_more()}
          </span>
          <ArrowRight
            aria-hidden
            className="size-3.5 transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
          />
        </Link>
      }
    >
      <Reveal>
        <Card>
          <CardContent className="overflow-hidden">
            <div className="overflow-x-auto">
              <div className="min-w-140">
                <ArchitectureDiagram />
              </div>
            </div>
          </CardContent>
        </Card>
        <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
          {msg.home_arch_note()}
        </p>
      </Reveal>
    </Section>
  );
}

function Help() {
  return (
    <Section
      id="help"
      eyebrow={msg.home_help_eyebrow()}
      title={msg.home_help_title()}
      className="border-t"
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES().map((s, i) => (
          <Reveal key={s.id} delay={(i % 3) * 80}>
            <Spotlight className="h-full rounded-2xl">
              <Link
                to="/services"
                hash={s.id}
                className="group block h-full rounded-2xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <Card className="h-full gap-0 p-6 transition-colors duration-200 group-hover:border-foreground/40">
                  <m.span
                    aria-hidden
                    className="mb-5 flex size-11 items-center justify-center rounded-xl bg-brand/10 text-brand ring-1 ring-brand/20"
                    whileHover={{ rotate: -8, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 14 }}
                  >
                    <s.icon size={20} strokeWidth={1.75} />
                  </m.span>
                  <h3 className="flex items-center justify-between gap-3 text-lg font-semibold tracking-tight text-balance">
                    {s.title}
                    <ArrowRight
                      aria-hidden
                      className="size-4 transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1 shrink-0 text-muted-foreground group-hover:text-brand"
                    />
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground text-pretty">
                    {s.summary}
                  </p>
                </Card>
              </Link>
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Process() {
  return (
    <Section
      id="process"
      eyebrow={msg.home_process_eyebrow()}
      title={msg.home_process_title()}
      className="border-t"
    >
      <div className="relative">
        <DrawX className="absolute inset-x-0 top-[0.8rem] hidden md:block" />
        <ol className="grid gap-8 md:grid-cols-5 md:gap-5">
          {WORK_PROCESSES().map((s, i) => (
            <li key={s.step} className="list-none">
              <Reveal delay={i * 120}>
                <span className="relative flex size-7 items-center justify-center rounded-full border bg-background font-mono text-xs text-brand ring-4 ring-background">
                  {s.step}
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground text-pretty">
                  {s.output}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
      <Reveal className="mt-10">
        <SeeMoreLink to="/services">{msg.home_process_more()}</SeeMoreLink>
      </Reveal>
    </Section>
  );
}

function Principles() {
  return (
    <Section
      id="principles"
      eyebrow={msg.home_principles_eyebrow()}
      title={msg.home_principles_title()}
      className="border-t"
      action={
        <SeeMoreLink to="/about">{msg.home_principles_more()}</SeeMoreLink>
      }
    >
      <div className="grid gap-8 md:grid-cols-3">
        {PRINCIPLES()
          .slice(0, 3)
          .map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <h3 className="text-xl font-semibold leading-snug tracking-tight text-balance">
                {p.title}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground text-pretty">
                {p.body}
              </p>
            </Reveal>
          ))}
      </div>
    </Section>
  );
}

const STACK_SNAPSHOTS = [
  {
    label: "Frontend",
    items: [
      { name: "React", slug: "react" },
      { name: "TanStack Start", slug: "tanstack" },
      { name: "Next.js", slug: "nextdotjs" },
      { name: "TypeScript", slug: "typescript" },
    ],
  },
  {
    label: "Backend",
    items: [
      { name: "Node.js", slug: "nodedotjs" },
      { name: "Express.js", slug: "express" },
      { name: "Hono", slug: "hono" },
      { name: "NestJS", slug: "nestjs" },
    ],
  },
  {
    label: "Data",
    items: [
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "Cloudflare D1", slug: "cloudflare" },
      { name: "Prisma", slug: "prisma" },
      { name: "Drizzle", slug: "drizzle" },
      { name: "Redis", slug: "redis" },
    ],
  },
  {
    label: "Delivery",
    items: [
      { name: "Docker", slug: "docker" },
      { name: "GitHub Actions", slug: "githubactions" },
      { name: "Cloudflare", slug: "cloudflare" },
      { name: "Linux VPS", slug: "linux" },
    ],
  },
];

function Snapshot() {
  return (
    <Section
      id="stack-snapshot"
      eyebrow={msg.home_stack_eyebrow()}
      title={msg.home_stack_title()}
      className="border-t"
      action={<SeeMoreLink to="/stack">{msg.home_stack_more()}</SeeMoreLink>}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {STACK_SNAPSHOTS.map((g) => (
          <div key={g.label}>
            <p className="eyebrow mb-3">{g.label}</p>
            <ChipCloud
              items={g.items}
              getKey={(it) => it.name}
              render={(it) => <TechBadge name={it.name} slug={it.slug} />}
            />
          </div>
        ))}
      </div>
    </Section>
  );
}

function FinalCta() {
  return (
    <section className="wrap pb-8 pt-8">
      <Reveal>
        <Card className="relative gap-0 overflow-hidden rounded-3xl p-8 sm:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-e-24 -top-24 size-72 rounded-full bg-brand/15 blur-3xl"
          />
          <h2 className="relative max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {msg.home_cta_title()}
          </h2>
          <p className="relative mt-4 max-w-xl text-lg text-muted-foreground text-pretty">
            {msg.home_cta_body()}
          </p>
          <Separator className="relative my-8 max-w-xs" />
          <div className="relative flex flex-wrap gap-3">
            <Magnetic>
              <Button
                size="lg"
                className="rounded-full h-11 px-6"
                nativeButton={false}
                render={<Link to="/contact" />}
              >
                {msg.nav_start()}
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform duration-200 rtl:-scale-x-100 rtl:group-hover:-translate-x-1 shrink-0 text-muted-foreground group-hover:text-brand group-hover:translate-x-0"
                />
              </Button>
            </Magnetic>
            <Button
              variant="outline"
              className="rounded-full h-11 px-6"
              size="lg"
              nativeButton={false}
              render={<Link to="/about" />}
            >
              {msg.action_about_me()}
            </Button>
          </div>
        </Card>
      </Reveal>
    </section>
  );
}

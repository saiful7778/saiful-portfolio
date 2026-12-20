import * as msg from "#paraglide/messages";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import profileImage from "#/assets/images/saiful.jpg";
import { DotGrid } from "#/components/fx/dot-grid";
import { Magnetic } from "#/components/fx/magnetic";
import { Spotlight } from "#/components/fx/spotlight";
import { Reveal, RiseGroup, RiseItem } from "#/components/motion/reveal";
import { Section } from "#/components/Section";
import { Avatar, AvatarFallback, AvatarImage } from "#/components/ui/avatar";
import { Button } from "#/components/ui/button";
import { Card } from "#/components/ui/card";
import { GROWTH } from "#/constant/contents/growth";
import {
  LOOKING_FOR_PROJECTS,
  LOOKING_FOR_ROLES,
} from "#/constant/contents/looking-for";
import { PRINCIPLES } from "#/constant/contents/principles";
import { WORK_TIMELINE } from "#/constant/contents/work";
import { AI_WORKFLOW_STEPS } from "#/constant/contents/workflow";
import { pageMetadata } from "#/lib/build-metadata";
import { breadcrumbJsonLD, webPageJsonLD } from "#/lib/json-ld";
import { formatNumber } from "#/utils/formatNumber";

export const Route = createFileRoute("/_publicLayout/about")({
  head: ({ match }) =>
    pageMetadata({
      title: {
        absolute: msg.about_page_title(),
      },
      description: msg.about_page_description(),
      alternates: { canonical: match.pathname },
      jsonLd: [
        webPageJsonLD({
          pathname: match.pathname,
          name: msg.nav_about(),
          description: msg.nav_about_summary(),
          type: "ProfilePage",
        }),
        breadcrumbJsonLD(match.pathname, msg.nav_about()),
      ],
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <div className="relative isolate">
        <DotGrid />
        <header className="wrap grid gap-10 pb-14  pt-28 sm:pt-36 md:grid-cols-[14rem_1fr] md:gap-14">
          <Reveal>
            <Avatar className="size-40 rounded-3xl md:size-56">
              <AvatarImage
                src={profileImage}
                alt={msg.common_avatar_alt({ name: msg.site_name() })}
                width={224}
                height={224}
                className="object-cover"
              />
              <AvatarFallback className="rounded-3xl text-3xl">
                SR
              </AvatarFallback>
            </Avatar>
          </Reveal>
          <RiseGroup>
            <RiseItem as="p" className="eyebrow mb-4">
              {msg.nav_about()}
            </RiseItem>
            <RiseItem
              as="h1"
              className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
            >
              {msg.about_title()}
            </RiseItem>
            <RiseItem className="mt-6 max-w-2xl space-y-4 text-lg text-muted-foreground text-pretty">
              <p>{msg.about_paragraph_1()}</p>
              <p>{msg.about_paragraph_2()}</p>
            </RiseItem>
          </RiseGroup>
        </header>
      </div>

      <Section
        eyebrow={msg.about_journey_eyebrow()}
        title={msg.about_journey_title()}
      >
        <ol className="max-w-3xl ltr:border-l rtl:border-r space-y-6">
          {WORK_TIMELINE().map((t, i) => (
            <Reveal key={t.title} delay={i * 70}>
              <li className="relative list-none pb-10 ps-8 last:pb-0">
                <span
                  className="absolute -inset-s-1.25 top-2 h-2.5 w-2.5 rounded-full bg-brand"
                  aria-hidden
                />
                <p className="eyebrow">{t.period}</p>
                <h3 className="mt-1.5 text-lg font-semibold tracking-tight">
                  {t.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground text-pretty">
                  {t.body}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-10">
          <p className="max-w-2xl text-sm text-muted-foreground">
            {msg.about_dates_note()}
          </p>
        </Reveal>
      </Section>

      <Section
        eyebrow={msg.section_principles()}
        title={msg.about_principles_title()}
        className="border-t"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {PRINCIPLES().map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 70} className="h-full">
              <article className="group h-full rounded-2xl border bg-card/40 p-6 transition-colors duration-200 hover:bg-card/70">
                <p className="font-mono text-xs font-medium tracking-[0.18em] text-brand">
                  {formatNumber(i + 1).padStart(2, formatNumber(0))}
                </p>
                <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight text-balance">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">
                  {p.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        eyebrow={msg.about_ai_eyebrow()}
        title={msg.about_ai_title()}
        className="border-t"
      >
        <div className="grid gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-start">
          <Reveal>
            <div className="rounded-2xl border bg-card/40 p-6 sm:p-7">
              <p className="text-base leading-relaxed text-muted-foreground text-pretty">
                {msg.about_ai_intro()}
              </p>
              <p className="mt-4 border-t pt-4 text-sm leading-relaxed text-foreground/85 text-pretty">
                {msg.about_ai_closing()}
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <ol className="grid gap-3">
              {AI_WORKFLOW_STEPS().map((s, i) => (
                <li
                  key={s}
                  className="grid grid-cols-[2.75rem_1fr] items-start gap-4 rounded-2xl border bg-background/60 px-4 py-4 sm:px-5"
                >
                  <span
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border bg-card font-mono text-xs font-medium text-brand"
                    aria-hidden="true"
                  >
                    {formatNumber(i + 1).padStart(2, formatNumber(0))}
                  </span>
                  <p className="pt-1.5 text-sm leading-relaxed text-foreground/90 text-pretty">
                    {s}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Section>

      <Section
        eyebrow={msg.about_growth_eyebrow()}
        title={msg.about_growth_title()}
        className="border-t"
      >
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-start">
            <p className="max-w-md text-base leading-relaxed text-muted-foreground text-pretty">
              {msg.about_growth_intro()}
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {GROWTH.map((g) => (
                <li
                  key={g}
                  className="flex gap-3 rounded-xl border bg-card/30 px-4 py-3 text-sm leading-relaxed text-foreground/90"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                    aria-hidden="true"
                  />
                  <span className="text-pretty">{g}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Section>

      <Section
        eyebrow={msg.looking_for_heading()}
        title={msg.about_looking_title()}
        className="border-t"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <Spotlight className="h-full rounded-2xl">
              <Card className="h-full gap-0 p-7">
                <h3 className="text-lg font-semibold tracking-tight">
                  {msg.about_in_role()}
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-foreground/90">
                  {LOOKING_FOR_ROLES().map((r) => (
                    <li key={r} className="text-pretty">
                      {r}
                    </li>
                  ))}
                </ul>
              </Card>
            </Spotlight>
          </Reveal>
          <Reveal delay={70}>
            <Spotlight className="h-full rounded-2xl">
              <Card className="h-full gap-0 p-7">
                <h3 className="text-lg font-semibold tracking-tight">
                  {msg.about_in_project()}
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-foreground/90">
                  {LOOKING_FOR_PROJECTS().map((r) => (
                    <li key={r} className="text-pretty">
                      {r}
                    </li>
                  ))}
                </ul>
              </Card>
            </Spotlight>
          </Reveal>
        </div>
        <Reveal className="mt-8">
          <p className="max-w-3xl text-base text-muted-foreground text-pretty">
            {msg.looking_for_direction()}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <Button
                variant="glow"
                size="lg"
                className="h-11 rounded-full px-6"
                nativeButton={false}
                render={<Link to="/contact" />}
              >
                {msg.about_get_in_touch()}
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform duration-200 rtl:-scale-x-100 shrink-0 text-muted-foreground0"
                />
              </Button>
            </Magnetic>
            <Button
              size="lg"
              variant="outline"
              className="h-11 rounded-full px-6"
              nativeButton={false}
              render={<Link to="/works" />}
            >
              {msg.action_see_work()}
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}

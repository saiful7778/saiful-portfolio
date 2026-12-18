import * as msg from "#paraglide/messages";
import { createFileRoute } from "@tanstack/react-router";
import { cn } from "cn";
import { BookOpen, CheckCircle2, CircleDashed } from "lucide-react";

import { ChipCloud } from "#/components/fx/chip-cloud";
import { Reveal } from "#/components/motion/reveal";
import { Section } from "#/components/Section";
import { PageHero } from "#/components/sections/page-hero";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#/components/ui/card";
import { TechBadge } from "#/components/ui/tech-badge";
import { DEPLOYMENT_PLATFORMS } from "#/constant/contents/deployment-platforms";
import { TECH_STACKS } from "#/constant/contents/tech-stacks";
import { pageMetadata } from "#/lib/build-metadata";
import { breadcrumbJsonLD, webPageJsonLD } from "#/lib/json-ld";
import { formatNumber } from "#/utils/formatNumber";

export const Route = createFileRoute("/_publicLayout/stack")({
  head: ({ match }) =>
    pageMetadata({
      title: msg.stack_page_title(),
      alternates: { canonical: match.pathname },
      jsonLd: [
        webPageJsonLD({
          pathname: match.pathname,
          name: msg.nav_stack(),
          description: msg.nav_stack_summary(),
        }),
        breadcrumbJsonLD(match.pathname, msg.nav_stack()),
      ],
    }),
  component: StackPage,
});

export const studying = {
  title: "Studying",
  note: "Concepts I understand and use in design decisions, but have not yet proven under production load.",
  items: [
    "Clean Architecture",
    "Domain-Driven Design",
    "Modular monoliths",
    "Dependency Injection and IoC",
    "SOLID and OOP",
    "Data structures and algorithms",
    "Event-driven architecture (Redis Pub/Sub only so far)",
    "Microservices and distributed systems",
    "Retrieval-Augmented Generation (RAG)",
  ],
};

function StackPage() {
  const legend = [
    {
      icon: CheckCircle2,
      title: msg.stack_worked_heading(),
      body: msg.stack_legend_worked_body(),
      tone: "text-emerald-600 dark:text-emerald-400",
      bg: "bg-emerald-500/10 ring-emerald-500/20",
    },
    {
      icon: BookOpen,
      title: msg.stack_legend_studying(),
      body: msg.stack_legend_studying_body(),
      tone: "text-amber-600 dark:text-amber-400",
      bg: "bg-amber-500/10 ring-amber-500/20",
    },
    {
      icon: CircleDashed,
      title: msg.stack_legend_not(),
      body: msg.stack_legend_not_body(),
      tone: "text-muted-foreground",
      bg: "bg-muted ring-border",
    },
  ] as const;

  return (
    <>
      <PageHero title={msg.nav_stack()} summary={msg.nav_stack_summary()} />

      <section className="wrap pb-6" aria-label={msg.stack_legend_label()}>
        <div className="grid gap-4 md:grid-cols-3">
          {legend.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={i * 70} className="h-full">
                <Card className="h-full">
                  <CardContent>
                    <div className="flex items-start gap-3">
                      <span
                        className={cn(
                          "mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg ring-1",
                          item.bg,
                          item.tone
                        )}
                      >
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground">
                          {item.title}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground text-pretty">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </section>

      <Section
        eyebrow={msg.stack_worked_heading()}
        title={msg.stack_worked_title()}
      >
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {TECH_STACKS.map((g, i) => (
            <Reveal key={g.id} delay={(i % 3) * 60} className="h-full">
              <Card className="h-full [--card-spacing:--spacing(5)]">
                <CardHeader>
                  <CardTitle>
                    <h3 className="font-semibold tracking-tight text-foreground">
                      {g.title}
                    </h3>
                  </CardTitle>
                  {g.note && (
                    <CardDescription className="leading-relaxed text-muted-foreground text-pretty">
                      {g.note}
                    </CardDescription>
                  )}
                  <CardAction>{formatNumber(g.items.length)}</CardAction>
                </CardHeader>
                <CardContent>
                  <ChipCloud
                    items={g.items}
                    getKey={(it) => (typeof it === "string" ? it : it.name)}
                    render={(it) => {
                      const name = typeof it === "string" ? it : it.name;
                      const slug = typeof it === "string" ? null : it.slug;
                      return <TechBadge name={name} slug={slug} />;
                    }}
                  />
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        eyebrow={msg.stack_choose_eyebrow()}
        title={msg.stack_choose_title()}
        className="border-t"
      >
        <div className="grid gap-4 md:grid-cols-3">
          {DEPLOYMENT_PLATFORMS().map((d, i) => (
            <Reveal key={d.title} delay={i * 70} className="h-full">
              <Card className="h-full">
                <CardContent>
                  <p className="font-mono text-xs font-medium tracking-[0.18em] text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                    {d.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground text-pretty">
                    {d.body}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <Card className="border-dashed bg-muted/20">
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                {msg.stack_patterns_note()}
              </p>
            </CardContent>
          </Card>
        </Reveal>
      </Section>

      <Section
        eyebrow={studying.title}
        title={msg.stack_studying_title()}
        className="border-t"
      >
        <Reveal>
          <Card>
            <CardHeader>
              <div className="flex items-start gap-3">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 ring-1 ring-amber-500/20 dark:text-amber-400">
                  <BookOpen className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <CardTitle>
                    <p className="text-sm font-medium text-foreground">
                      {msg.stack_legend_studying()}
                    </p>
                  </CardTitle>
                  <CardDescription className="mt-1 max-w-2xl">
                    <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                      {studying.note}
                    </p>
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="grid gap-2 sm:grid-cols-2">
                {studying.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-500/70"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </Reveal>
      </Section>
    </>
  );
}

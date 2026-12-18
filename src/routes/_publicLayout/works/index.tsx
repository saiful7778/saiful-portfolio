import * as msg from "#paraglide/messages";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Spotlight } from "#/components/fx/spotlight";
import { Reveal } from "#/components/motion/reveal";
import { PageHero } from "#/components/sections/page-hero";
import { Badge } from "#/components/ui/badge";
import { Card } from "#/components/ui/card";
import { TechLogo } from "#/components/ui/tech-logo";
import { PROJECT_EXPERIENCES, PROJECTS } from "#/constant/contents/projects";
import type { Project } from "#/constant/contents/projects";
import { pageMetadata } from "#/lib/build-metadata";
import { breadcrumbJsonLD, itemListJsonLD, webPageJsonLD } from "#/lib/json-ld";

export const Route = createFileRoute("/_publicLayout/works/")({
  head: ({ match }) =>
    pageMetadata({
      title: msg.work_page_title(),
      alternates: { canonical: match.pathname },
      jsonLd: [
        webPageJsonLD({
          pathname: match.pathname,
          name: msg.nav_work(),
          description: msg.nav_work_summary(),
          type: "CollectionPage",
        }),
        breadcrumbJsonLD(match.pathname, msg.nav_work()),
        itemListJsonLD({
          pathname: match.pathname,
          name: msg.nav_work(),
          type: "CreativeWork",
          items: PROJECTS.map((p) => ({
            name: p.title,
            description: p.summary,
            pathname: `/works/${p.slug}`,
          })),
        }),
      ],
    }),
  component: WorkPage,
});

function WorkPage() {
  const client = PROJECTS.filter((p) => p.kind === "client");
  const other = PROJECTS.filter((p) => p.kind !== "client");

  return (
    <>
      <PageHero title={msg.nav_work()} summary={msg.nav_work_summary()} />

      <div className="space-y-30 wrap pb-20 divide-y">
        <section aria-labelledby="client-work">
          <div className="space-y-2 border-b pb-4">
            <h2 id="client-work" className="eyebrow">
              {msg.work_client_heading()}
            </h2>
          </div>
          <div className="divide-y">
            {client.map((p, i) => (
              <Reveal key={p.slug} delay={i * 70}>
                <ProjectRow project={p} />
              </Reveal>
            ))}
          </div>
        </section>
        <section aria-labelledby="experiments">
          <div className="border-b space-y-2 pb-4">
            <h2 id="experiments" className="eyebrow">
              {msg.work_other_heading()}
            </h2>
            <p className="max-w-2xl w-full text-sm text-muted-foreground">
              {msg.work_other_note()}
            </p>
          </div>
          <div className="divide-y">
            {other.map((p, i) => (
              <Reveal key={p.slug} delay={i * 70}>
                <ProjectRow project={p} />
              </Reveal>
            ))}
          </div>
        </section>
        <section aria-labelledby="more">
          <div className="space-y-2 pb-6">
            <h2 id="more" className="eyebrow">
              {msg.work_more_heading()}
            </h2>
            <p className="max-w-2xl w-full text-sm text-muted-foreground">
              {msg.work_more_note()}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECT_EXPERIENCES().map((e, i) => (
              <Reveal key={e.title} delay={(i % 3) * 70}>
                <Spotlight className="h-full rounded-2xl">
                  <Card className="h-full gap-1.5 p-5">
                    <h3 className="text-base font-semibold tracking-tight">
                      {e.title}
                    </h3>
                    <p className="text-sm text-muted-foreground text-pretty">
                      {e.body}
                    </p>
                  </Card>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <Link
      to="/works/$wordSlug"
      params={{ wordSlug: project.slug }}
      className="group grid gap-3 px-2 py-6 outline-none transition-colors hover:bg-card/70 focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:grid-cols-[1fr_auto] sm:gap-10"
    >
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="eyebrow">{project.kindLabel}</p>
          <Badge variant="outline">{project.status}</Badge>
        </div>
        <h3 className="mt-2 text-xl font-semibold tracking-tight">
          {project.title}
        </h3>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground text-pretty">
          {project.summary}
        </p>
      </div>
      <div className="flex items-end justify-between gap-6 sm:flex-col sm:items-end sm:justify-between">
        <p
          dir="ltr"
          className="flex max-w-[16rem] flex-wrap items-center gap-2 text-xs text-muted-foreground sm:justify-end sm:text-end"
        >
          {project.stack.slice(0, 4).map((it, i) => {
            const name = typeof it === "string" ? it : it.name;
            const slug = typeof it === "string" ? null : it.slug;
            return (
              <span key={name} className="inline-flex items-center gap-1">
                {slug && <TechLogo slug={slug} className="size-3" />}
                {name}
                {i < Math.min(project.stack.length, 4) - 1 && (
                  <span className="text-muted-foreground/50">·</span>
                )}
              </span>
            );
          })}
        </p>
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand">
          {msg.project_read()}
          <ArrowRight
            aria-hidden
            className="size-3.5 transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}

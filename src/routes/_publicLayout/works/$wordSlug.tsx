import { useRef } from "react";

import * as msg from "#paraglide/messages";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { ChipCloud } from "#/components/fx/chip-cloud";
import { DotGrid } from "#/components/fx/dot-grid";
import { ScrollLine } from "#/components/fx/draw";
import { ArchitectureDiagram } from "#/components/graphics/architecture-diagram";
import { Reveal, RiseGroup, RiseItem } from "#/components/motion/reveal";
import { ProjectGraphic } from "#/components/ProjectCard";
import { Card, CardContent } from "#/components/ui/card";
import { Separator } from "#/components/ui/separator";
import { TechBadge } from "#/components/ui/tech-badge";
import { PROJECTS } from "#/constant/contents/projects";
import { useDrawProgress } from "#/hooks/useDrawProgress";
import { pageMetadata } from "#/lib/build-metadata";
import { breadcrumbJsonLD, webPageJsonLD } from "#/lib/json-ld";
import { formatNumber } from "#/utils/formatNumber";

export const Route = createFileRoute("/_publicLayout/works/$wordSlug")({
  loader: ({ params }) => {
    const totalProjectLength = PROJECTS.length;
    const projectIdx = PROJECTS.findIndex((p) => p.slug === params.wordSlug);
    if (projectIdx < 0) throw notFound();

    const project = PROJECTS[projectIdx];
    if (!project) throw notFound();

    const prevProject =
      PROJECTS[(projectIdx - 1 + totalProjectLength) % totalProjectLength];
    const nextProject = PROJECTS[(projectIdx + 1) % totalProjectLength];

    return { project, prevProject, nextProject };
  },
  head: ({ match, loaderData }) => {
    const title = loaderData?.project.title ?? msg.nav_work();
    return pageMetadata({
      title,
      description: loaderData?.project.summary,
      alternates: { canonical: match.pathname },
      jsonLd: [
        webPageJsonLD({
          pathname: match.pathname,
          name: title,
          description: loaderData?.project.summary ?? msg.nav_work_summary(),
        }),
        breadcrumbJsonLD(match.pathname, title, {
          pathname: "/works",
          name: msg.nav_work(),
        }),
      ],
    });
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { project, prevProject, nextProject } = Route.useLoaderData();
  const listRef = useRef<HTMLOListElement>(null);
  const progress = useDrawProgress(listRef);

  return (
    <article dir="ltr">
      <header className="wrap pb-10 pt-28 sm:pt-32 relative isolate">
        <DotGrid />
        <RiseGroup>
          <RiseItem>
            <Link
              to="/works"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft size={14} className="rtl:-scale-x-100" />{" "}
              {msg.nav_work()}
            </Link>
          </RiseItem>
          <RiseItem as="p" className="eyebrow mt-8">
            {project.kindLabel} · {project.status}
          </RiseItem>
          <RiseItem
            as="h1"
            className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
          >
            {project.title}
          </RiseItem>
          <RiseItem
            as="p"
            className="mt-5 max-w-2xl text-lg text-muted-foreground text-pretty"
          >
            {project.summary}
          </RiseItem>
        </RiseGroup>
      </header>

      <div className="wrap pb-12">
        <Reveal>
          <div className="rounded-3xl border bg-muted/40 p-6 sm:p-10">
            {project.slug === "business-data-dashboard" ? (
              <div className="overflow-x-auto">
                <div className="min-w-140">
                  <ArchitectureDiagram />
                </div>
              </div>
            ) : (
              <ProjectGraphic lottieIconData={project.lottieIconData} />
            )}
          </div>
        </Reveal>
      </div>

      <div className="wrap grid gap-12 pb-20 lg:grid-cols-[17rem_1fr] lg:gap-16">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <Card>
              <CardContent>
                <dl className="space-y-4">
                  <div>
                    <dt className="eyebrow">{msg.case_role()}</dt>
                    <dd className="mt-1 text-foreground/90">{project.role}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow">{msg.case_engagement()}</dt>
                    <dd className="mt-1 text-foreground/90">
                      {project.engagement}
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow">{msg.case_status()}</dt>
                    <dd className="mt-1 text-foreground/90">
                      {project.status}
                    </dd>
                  </div>
                  <Separator />
                  <div>
                    <dt className="eyebrow mb-2">{msg.nav_stack()}</dt>
                    <dd>
                      <ChipCloud
                        items={project.stack}
                        getKey={(it) => (typeof it === "string" ? it : it.name)}
                        render={(it) => {
                          const name = typeof it === "string" ? it : it.name;
                          const slug = typeof it === "string" ? null : it.slug;
                          return <TechBadge name={name} slug={slug} />;
                        }}
                      />
                    </dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          </Reveal>
        </aside>

        <div className="max-w-2xl space-y-14 text-[17px] leading-relaxed">
          <Reveal>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight">
              {msg.case_context()}
            </h2>
            <p className="text-pretty text-muted-foreground">
              {project.context}
            </p>
          </Reveal>

          <Reveal>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight">
              {msg.case_problem()}
            </h2>
            <p className="text-pretty text-muted-foreground">
              {project.problem}
            </p>
          </Reveal>

          <Reveal>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight">
              {msg.case_approach()}
            </h2>
            <ol ref={listRef} className="relative space-y-6 border-s ps-6.5">
              <ScrollLine progress={progress} />
              {project.approach.map((a, n) => (
                <li
                  key={a}
                  className="relative grid grid-cols-[2rem_1fr] gap-2 text-muted-foreground"
                >
                  <span
                    className="absolute inset-s-[-1.9rem] top-2 size-2 rounded-full bg-brand ring-4 ring-background"
                    aria-hidden
                  />
                  <span className="pt-1 font-mono text-sm text-brand">
                    {formatNumber(n + 1).padStart(2, formatNumber(0))}
                  </span>
                  <span className="text-pretty">{a}</span>
                </li>
              ))}
            </ol>
          </Reveal>

          <section>
            <Reveal>
              <h2 className="mb-4 text-2xl font-semibold tracking-tight">
                {msg.case_decisions()}
              </h2>
            </Reveal>
            <div className="space-y-8">
              {project.decisions.map((d, n) => (
                <Reveal key={d.title} delay={n * 60}>
                  <div className="border-s-2 ps-5">
                    <h3 className="text-lg font-semibold tracking-tight">
                      {d.title}
                    </h3>
                    <p className="mt-2 text-pretty text-muted-foreground">
                      {d.body}
                    </p>
                    {d.tradeoff && (
                      <p className="mt-3 text-pretty text-[15px]">
                        <span className="font-medium text-brand">
                          {msg.case_tradeoff()}{" "}
                        </span>
                        <span className="text-muted-foreground">
                          {d.tradeoff}
                        </span>
                      </p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          <Reveal>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight">
              {msg.case_delivery()}
            </h2>
            <ul className="list-disc space-y-3 pl-5 text-muted-foreground marker:text-border">
              {project.delivery.map((d) => (
                <li key={d} className="text-pretty">
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight">
              {msg.case_changes()}
            </h2>
            <ul className="list-disc space-y-3 pl-5 text-muted-foreground marker:text-border">
              {project.reflection.map((d) => (
                <li key={d} className="text-pretty">
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <div className="rounded-2xl border border-dashed p-5 text-[15px] text-muted-foreground">
              <span className="eyebrow me-2">{msg.case_not_published()}</span>
              {project.notPublished}
            </div>
          </Reveal>
        </div>
      </div>

      <nav aria-label={msg.case_more_label()} className="border-t">
        <div className="wrap grid gap-px sm:grid-cols-2">
          {prevProject && (
            <Link
              to="/works/$wordSlug"
              params={{ wordSlug: prevProject.slug }}
              className="group py-8 pe-4"
            >
              <p className="eyebrow inline-flex items-center gap-1.5">
                <ArrowLeft
                  size={13}
                  className="transition-transform group-hover:-translate-x-1 rtl:-scale-x-100 rtl:group-hover:translate-x-1"
                />
                {msg.case_prev()}
              </p>
              <p className="mt-2 text-lg font-semibold tracking-tight transition-colors group-hover:text-brand">
                {prevProject.title}
              </p>
            </Link>
          )}
          {nextProject && (
            <Link
              to="/works/$wordSlug"
              params={{ wordSlug: nextProject.slug }}
              className="group py-8 sm:ps-4 sm:text-end"
            >
              <p className="eyebrow inline-flex items-center gap-1.5">
                {msg.case_next()}
                <ArrowRight
                  aria-hidden
                  className="size-3 transition-transform duration-200 rtl:-scale-x-100 shrink-0 text-muted-foreground0"
                />
              </p>
              <p className="mt-2 text-lg font-semibold tracking-tight transition-colors group-hover:text-brand">
                {nextProject.title}
              </p>
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}

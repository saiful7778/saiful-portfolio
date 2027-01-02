import { useRef } from "react";

import * as msg from "#paraglide/messages";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import { ChipCloud } from "#/components/fx/chip-cloud";
import { DotGrid } from "#/components/fx/dot-grid";
import { ScrollLine } from "#/components/fx/draw";
import { ArchitectureDiagram } from "#/components/graphics/architecture-diagram";
import { LottieGraphic } from "#/components/lottie-graphic";
import { Reveal, RiseGroup, RiseItem } from "#/components/motion/reveal";
import { Card, CardContent } from "#/components/ui/card";
import {
  ScrollSpy,
  ScrollSpyAnchor,
  ScrollSpyLink,
} from "#/components/ui/scroll-spy";
import { Separator } from "#/components/ui/separator";
import { TechBadge } from "#/components/ui/tech-badge";
import { useDrawProgress } from "#/hooks/useDrawProgress";
import { pageMetadata } from "#/lib/build-metadata";
import {
  breadcrumbJsonLD,
  creativeWorkJsonLD,
  webPageJsonLD,
} from "#/lib/json-ld";
import { orpcTQClient } from "#/oRPC/orpc";
import { formatNumber } from "#/utils/formatNumber";

export const Route = createFileRoute("/_publicLayout/works/$wordSlug")({
  loader: async ({ context: { queryClient }, params }) => {
    try {
      return await queryClient.query(
        orpcTQClient.project.details.queryOptions({
          input: { slug: params.wordSlug },
          select: ({ data }) => data,
        })
      );
    } catch (error) {
      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "NOT_FOUND"
      )
        throw notFound();
      throw error;
    }
  },
  head: ({ match, loaderData }) => {
    const title = loaderData?.title ?? msg.nav_work();
    const description = loaderData?.summary ?? msg.nav_work_summary();
    return pageMetadata({
      title,
      description,
      keywords: loaderData
        ? [
            title,
            loaderData.kindLabel,
            ...loaderData.stack.map((t) =>
              typeof t === "string" ? t : t.name
            ),
            "Saiful Islam Rafi",
            "portfolio project",
          ]
        : undefined,
      alternates: { canonical: match.pathname },
      jsonLd: [
        webPageJsonLD({
          pathname: match.pathname,
          name: title,
          description,
        }),
        breadcrumbJsonLD(match.pathname, title, {
          pathname: "/works",
          name: msg.nav_work(),
        }),
        ...(loaderData
          ? [
              creativeWorkJsonLD({
                pathname: match.pathname,
                name: title,
                description,
                keywords: loaderData.stack.map((t) =>
                  typeof t === "string" ? t : t.name
                ),
              }),
            ]
          : []),
      ],
    });
  },
  component: RouteComponent,
});

function RouteComponent() {
  const project = Route.useLoaderData();
  const { prev: prevProject, next: nextProject, relatedCases } = project;
  const listRef = useRef<HTMLOListElement>(null);
  const progress = useDrawProgress(listRef);

  const hasTryIt =
    Boolean(project.stagingUrl) ||
    Boolean(project.sourceUrl) ||
    (project.demoAccounts?.length ?? 0) > 0;
  const toc = [
    ...(hasTryIt ? [{ id: "try-it", label: msg.work_try_it() }] : []),
    { id: "context", label: msg.case_context() },
    { id: "problem", label: msg.case_problem() },
    { id: "approach", label: msg.case_approach() },
    { id: "decisions", label: msg.case_decisions() },
    { id: "delivery", label: msg.case_delivery() },
    { id: "changes", label: msg.case_changes() },
    ...((project.features?.length ?? 0) > 0
      ? [{ id: "features", label: msg.work_features() }]
      : []),
    ...((project.responsibilities?.length ?? 0) > 0
      ? [{ id: "responsibilities", label: msg.work_responsibilities() }]
      : []),
    ...((project.architecture?.length ?? 0) > 0
      ? [{ id: "architecture", label: msg.work_architecture() }]
      : []),
    ...((project.implementation?.length ?? 0) > 0
      ? [{ id: "implementation", label: msg.work_implementation() }]
      : []),
    ...((project.challenges?.length ?? 0) > 0
      ? [{ id: "challenges", label: msg.work_challenges() }]
      : []),
    { id: "related-case-studies", label: msg.work_related_case_studies() },
    ...((project.outcome?.length ?? 0) > 0
      ? [{ id: "outcome", label: msg.work_outcome() }]
      : []),
    ...((project.futureImprovements?.length ?? 0) > 0
      ? [{ id: "future-improvements", label: msg.work_future() }]
      : []),
    ...((project.gallery?.length ?? 0) > 0
      ? [{ id: "project-screenshots", label: msg.work_screenshots() }]
      : []),
  ];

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
              <LottieGraphic data={project.lottieIconData} />
            )}
          </div>
        </Reveal>
      </div>

      <div className="wrap grid gap-10 pb-20 lg:grid-cols-[1fr_17rem]">
        <div className="space-y-14 text-lg leading-relaxed">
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

          {(project.stagingUrl ||
            project.sourceUrl ||
            (project.demoAccounts && project.demoAccounts.length > 0)) && (
            <Reveal>
              <h2
                id="try-it"
                className="mb-4 scroll-mt-28 text-2xl font-semibold tracking-tight"
              >
                {msg.work_try_it()}
              </h2>
              <div className="space-y-5 rounded-2xl border p-5">
                <div className="flex flex-wrap items-center gap-3">
                  {project.stagingUrl && (
                    <a
                      href={project.stagingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium text-brand transition-colors hover:bg-muted"
                    >
                      {msg.work_staging_site()}
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </a>
                  )}
                  {project.sourceUrl && (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium text-brand transition-colors hover:bg-muted"
                    >
                      {msg.work_source_code()}
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </a>
                  )}
                </div>
                {project.demoAccounts && project.demoAccounts.length > 0 && (
                  <div>
                    <p className="eyebrow mb-2">{msg.work_demo_login()}</p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead className="text-xs text-muted-foreground">
                          <tr>
                            <th className="py-1.5 pe-4 font-medium">
                              {msg.work_demo_role()}
                            </th>
                            <th className="py-1.5 pe-4 font-medium">
                              {msg.work_demo_email()}
                            </th>
                            <th className="py-1.5 font-medium">
                              {msg.work_demo_password()}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="font-mono text-sm">
                          {project.demoAccounts.map((account) => (
                            <tr key={account.email} className="border-t">
                              <td className="py-1.5 pe-4 font-sans text-muted-foreground">
                                {account.role}
                              </td>
                              <td className="py-1.5 pe-4">{account.email}</td>
                              <td className="py-1.5">{account.password}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          )}

          <Reveal>
            <h2
              id="context"
              className="mb-4 scroll-mt-28 text-2xl font-semibold tracking-tight"
            >
              {msg.case_context()}
            </h2>
            <p className="text-pretty text-muted-foreground">
              {project.context}
            </p>
          </Reveal>

          <Reveal>
            <h2
              id="problem"
              className="mb-4 scroll-mt-28 text-2xl font-semibold tracking-tight"
            >
              {msg.case_problem()}
            </h2>
            <p className="text-pretty text-muted-foreground">
              {project.problem}
            </p>
          </Reveal>

          <Reveal>
            <h2
              id="approach"
              className="mb-4 scroll-mt-28 text-2xl font-semibold tracking-tight"
            >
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
              <h2
                id="decisions"
                className="mb-4 scroll-mt-28 text-2xl font-semibold tracking-tight"
              >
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
                      <p className="mt-3 text-pretty text-sm">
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
            <h2
              id="delivery"
              className="mb-4 scroll-mt-28 text-2xl font-semibold tracking-tight"
            >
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
            <h2
              id="changes"
              className="mb-4 scroll-mt-28 text-2xl font-semibold tracking-tight"
            >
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

          {project.features && project.features.length > 0 && (
            <Reveal>
              <h2
                id="features"
                className="mb-4 scroll-mt-28 text-2xl font-semibold tracking-tight"
              >
                {msg.work_features()}
              </h2>
              <ul className="list-disc space-y-3 pl-5 text-muted-foreground marker:text-border">
                {project.features.map((d) => (
                  <li key={d} className="text-pretty">
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {project.responsibilities && project.responsibilities.length > 0 && (
            <Reveal>
              <h2
                id="responsibilities"
                className="mb-4 scroll-mt-28 text-2xl font-semibold tracking-tight"
              >
                {msg.work_responsibilities()}
              </h2>
              <ul className="list-disc space-y-3 pl-5 text-muted-foreground marker:text-border">
                {project.responsibilities.map((d) => (
                  <li key={d} className="text-pretty">
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {project.architecture && project.architecture.length > 0 && (
            <Reveal>
              <h2
                id="architecture"
                className="mb-4 scroll-mt-28 text-2xl font-semibold tracking-tight"
              >
                {msg.work_architecture()}
              </h2>
              <ul className="list-disc space-y-3 pl-5 text-muted-foreground marker:text-border">
                {project.architecture.map((d) => (
                  <li key={d} className="text-pretty">
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {project.implementation && project.implementation.length > 0 && (
            <Reveal>
              <h2
                id="implementation"
                className="mb-4 scroll-mt-28 text-2xl font-semibold tracking-tight"
              >
                {msg.work_implementation()}
              </h2>
              <ul className="list-disc space-y-3 pl-5 text-muted-foreground marker:text-border">
                {project.implementation.map((d) => (
                  <li key={d} className="text-pretty">
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {project.challenges && project.challenges.length > 0 && (
            <Reveal>
              <h2
                id="challenges"
                className="mb-4 scroll-mt-28 text-2xl font-semibold tracking-tight"
              >
                {msg.work_challenges()}
              </h2>
              <ul className="list-disc space-y-3 pl-5 text-muted-foreground marker:text-border">
                {project.challenges.map((d) => (
                  <li key={d} className="text-pretty">
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          <RelatedCaseStudies cases={relatedCases} />

          {project.outcome && project.outcome.length > 0 && (
            <Reveal>
              <h2
                id="outcome"
                className="mb-4 scroll-mt-28 text-2xl font-semibold tracking-tight"
              >
                {msg.work_outcome()}
              </h2>
              <ul className="list-disc space-y-3 pl-5 text-muted-foreground marker:text-border">
                {project.outcome.map((d) => (
                  <li key={d} className="text-pretty">
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {project.futureImprovements &&
            project.futureImprovements.length > 0 && (
              <Reveal>
                <h2
                  id="future-improvements"
                  className="mb-4 scroll-mt-28 text-2xl font-semibold tracking-tight"
                >
                  {msg.work_future()}
                </h2>
                <ul className="list-disc space-y-3 pl-5 text-muted-foreground marker:text-border">
                  {project.futureImprovements.map((d) => (
                    <li key={d} className="text-pretty">
                      {d}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

          <Reveal>
            <div className="rounded-2xl border border-dashed p-5 text-sm text-muted-foreground">
              <span className="eyebrow me-2">{msg.case_not_published()}</span>
              {project.notPublished}
            </div>
          </Reveal>
        </div>
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <Reveal>
            <Card>
              <CardContent>
                <p className="eyebrow mb-3">{msg.case_toc()}</p>
                <ScrollSpy
                  orientation="vertical"
                  offset={100}
                  threshold={0}
                  defaultValue={toc[0]?.id}
                  className="gap-0.5"
                >
                  {toc.map((item) => (
                    <ScrollSpyAnchor key={item.id} value={item.id} />
                  ))}
                  {toc.map((item, index) => (
                    <ScrollSpyLink
                      key={item.id}
                      value={item.id}
                      className="flex items-baseline gap-2 rounded-md px-2.5 py-1.5 text-sm"
                    >
                      <span className="shrink-0 font-mono text-xs text-brand">
                        {formatNumber(index + 1).padStart(2, formatNumber(0))}
                      </span>
                      <span>{item.label}</span>
                    </ScrollSpyLink>
                  ))}
                </ScrollSpy>
              </CardContent>
            </Card>
          </Reveal>
        </aside>
      </div>

      {project.gallery && project.gallery.length > 0 && (
        <section
          aria-labelledby="project-screenshots"
          className="wrap border-t py-16"
        >
          <Reveal>
            <h2
              id="project-screenshots"
              className="mb-6 scroll-mt-28 text-2xl font-semibold tracking-tight"
            >
              {msg.work_screenshots()}
            </h2>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {project.gallery.map((image, index) => (
              <Reveal
                key={image.src}
                delay={(index % 2) * 80}
                className={index === 0 ? "md:col-span-2" : undefined}
              >
                <figure className="overflow-hidden rounded-2xl border bg-muted/40">
                  <a
                    href={image.src}
                    target="_blank"
                    rel="noreferrer"
                    className="block outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full transition-transform duration-300 hover:scale-[1.01]"
                    />
                  </a>
                  <figcaption className="border-t px-5 py-3 text-sm text-muted-foreground">
                    {image.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <nav aria-label={msg.case_more_label()} className="border-t">
        <div className="wrap grid gap-px sm:grid-cols-2">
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
        </div>
      </nav>
    </article>
  );
}

function RelatedCaseStudies({
  cases,
}: {
  cases: Array<{
    slug: string;
    title: string;
    summary: string;
    category: string;
  }>;
}) {
  return (
    <Reveal>
      <h2
        id="related-case-studies"
        className="mb-4 scroll-mt-28 text-2xl font-semibold tracking-tight"
      >
        {msg.work_related_case_studies()}
      </h2>
      {cases.length === 0 ? (
        <p className="text-muted-foreground">
          {msg.work_no_related_case_studies()}
        </p>
      ) : (
        <div className="space-y-3">
          {cases.map((c) => (
            <Link
              key={c.slug}
              to="/case-studies/$slug"
              params={{ slug: c.slug }}
              className="group flex items-start justify-between gap-4 rounded-xl border p-4 transition-colors hover:bg-card/70"
            >
              <div>
                <p className="eyebrow">{c.category}</p>
                <p className="mt-1 font-medium">{c.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {c.summary}
                </p>
              </div>
              <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 rtl:-scale-x-100" />
            </Link>
          ))}
        </div>
      )}
    </Reveal>
  );
}

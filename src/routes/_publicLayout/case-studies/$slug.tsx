import * as msg from "#paraglide/messages";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { DotGrid } from "#/components/fx/dot-grid";
import { LottieGraphic } from "#/components/lottie-graphic";
import { Reveal, RiseGroup, RiseItem } from "#/components/motion/reveal";
import { Badge } from "#/components/ui/badge";
import { Card, CardContent } from "#/components/ui/card";
import { Separator } from "#/components/ui/separator";
import { TechBadge } from "#/components/ui/tech-badge";
import { ArchDiagram } from "#/features/case-study/components/ArchDiagram";
import {
  ListSection,
  ProseSection,
  SectionBlock,
} from "#/features/case-study/components/CaseStudySections";
import { pageMetadata } from "#/lib/build-metadata";
import { articleJsonLD, breadcrumbJsonLD, webPageJsonLD } from "#/lib/json-ld";
import { orpcTQClient } from "#/oRPC/orpc";

export const Route = createFileRoute("/_publicLayout/case-studies/$slug")({
  loader: async ({ context: { queryClient }, params: { slug } }) => {
    try {
      const [item, projects] = await Promise.all([
        queryClient.query(
          orpcTQClient.caseStudy.details.queryOptions({
            input: { slug },
            select: ({ data }) => data,
          })
        ),
        queryClient.query(
          orpcTQClient.project.list.queryOptions({
            input: { limit: 100 },
            select: ({ data }) => data.data,
          })
        ),
      ]);
      return {
        ...item,
        relatedProjectItems: projects.filter((p) =>
          item.relatedProjects.includes(p.slug)
        ),
      };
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
    const title = loaderData?.title ?? msg.nav_case_studies();
    const description = loaderData?.summary ?? msg.case_studies_page_summary();
    return pageMetadata({
      title,
      description,
      keywords: loaderData
        ? [
            title,
            loaderData.category,
            loaderData.caseStudyType,
            ...loaderData.technologies.map((t) =>
              typeof t === "string" ? t : t.name
            ),
            "Saiful Islam Rafi",
            "case study",
          ]
        : undefined,
      alternates: { canonical: match.pathname },
      openGraph: { type: "article" },
      jsonLd: [
        webPageJsonLD({
          pathname: match.pathname,
          name: title,
          description,
          type: "WebPage",
        }),
        breadcrumbJsonLD(match.pathname, title, {
          pathname: "/case-studies",
          name: msg.nav_case_studies(),
        }),
        ...(loaderData
          ? [
              articleJsonLD({
                pathname: match.pathname,
                headline: title,
                description,
                keywords: [
                  loaderData.category,
                  loaderData.caseStudyType,
                  ...loaderData.technologies.map((t) =>
                    typeof t === "string" ? t : t.name
                  ),
                ],
              }),
            ]
          : []),
      ],
    });
  },
  component: CaseStudyRoute,
});

function CaseStudyRoute() {
  const item = Route.useLoaderData();
  const {
    prev,
    next,
    relatedCases,
    relatedProjectItems: relatedProjects,
  } = item;

  return (
    <article dir="ltr">
      <header className="wrap pb-10 pt-28 sm:pt-32 relative isolate">
        <DotGrid />
        <RiseGroup>
          <RiseItem>
            <Link
              to="/case-studies"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft size={14} />
              {msg.nav_case_studies()}
            </Link>
          </RiseItem>
          <RiseItem as="div" className="mt-8 flex flex-wrap items-center gap-2">
            <span className="eyebrow">{item.category}</span>
            <Badge variant="outline">{item.caseStudyType}</Badge>
          </RiseItem>
          <RiseItem
            as="h1"
            className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
          >
            {item.title}
          </RiseItem>
          <RiseItem
            as="p"
            className="mt-5 max-w-2xl text-lg text-muted-foreground text-pretty"
          >
            {item.summary}
          </RiseItem>
          <RiseItem as="p" className="mt-4 text-sm text-muted-foreground">
            {msg.case_study_author()}: {msg.site_name()}
          </RiseItem>
        </RiseGroup>
      </header>

      <div className="wrap pb-12">
        <Reveal>
          <div className="rounded-3xl border bg-muted/40 p-6 sm:p-10">
            <LottieGraphic
              data={item.lottieIconData}
              containerClassName="h-48 max-h-none sm:h-72"
            />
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
                    <dt className="eyebrow">
                      {msg.case_study_problem_label()}
                    </dt>
                    <dd className="mt-1 text-sm text-foreground/90">
                      {item.category}
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow">Type</dt>
                    <dd className="mt-1 text-sm text-foreground/90">
                      {item.caseStudyType}
                    </dd>
                  </div>
                  {relatedProjects.length > 0 && (
                    <div>
                      <dt className="eyebrow">
                        {msg.case_study_related_projects()}
                      </dt>
                      <dd className="mt-1 space-y-1">
                        {relatedProjects.map((p) => (
                          <Link
                            key={p.slug}
                            to="/works/$wordSlug"
                            params={{ wordSlug: p.slug }}
                            className="block text-sm text-brand hover:underline"
                          >
                            {p.title}
                          </Link>
                        ))}
                      </dd>
                    </div>
                  )}
                  <Separator />
                  <div>
                    <dt className="eyebrow mb-2">{msg.nav_stack()}</dt>
                    <dd className="flex flex-wrap gap-2">
                      {item.technologies.map((t) => {
                        const name = typeof t === "string" ? t : t.name;
                        const slug = typeof t === "string" ? null : t.slug;
                        return <TechBadge key={name} name={name} slug={slug} />;
                      })}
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
              {msg.case_study_tldr()}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Tldr
                label={msg.case_study_problem_label()}
                value={item.tldr.problem}
              />
              <Tldr
                label={msg.case_study_solution_label()}
                value={item.tldr.solution}
              />
              <Tldr
                label={msg.case_study_decision_label()}
                value={item.tldr.decision}
              />
              <Tldr
                label={msg.case_study_outcome_label()}
                value={item.tldr.outcome}
              />
            </div>
          </Reveal>

          <ProseSection
            title={msg.case_study_context()}
            paragraphs={item.context}
          />
          <ProseSection
            title={msg.case_study_problem()}
            paragraphs={item.problem}
          />
          {item.investigation && (
            <ListSection
              title={msg.case_study_investigation()}
              items={item.investigation}
            />
          )}
          {item.requirements && (
            <ListSection
              title={msg.case_study_requirements()}
              items={item.requirements}
            />
          )}

          {item.proposedArchitecture && (
            <Reveal>
              <h2 className="mb-4 text-2xl font-semibold tracking-tight">
                {msg.case_study_architecture()}
              </h2>
              {item.proposedArchitecture.intro && (
                <p className="mb-4 text-muted-foreground text-pretty">
                  {item.proposedArchitecture.intro}
                </p>
              )}
              {item.proposedArchitecture.diagram && (
                <ArchDiagram name={item.proposedArchitecture.diagram} />
              )}
              {item.proposedArchitecture.points && (
                <ul className="list-disc space-y-2 pl-5 text-muted-foreground marker:text-border">
                  {item.proposedArchitecture.points.map((p) => (
                    <li key={p} className="text-pretty">
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          )}

          {item.implementation?.map((s) => (
            <SectionBlock key={`${s.type}-${s.title}`} section={s} />
          ))}
          {item.decisions?.map((s) => (
            <SectionBlock key={`d-${s.type}-${s.title}`} section={s} />
          ))}
          {item.verification && (
            <ListSection
              title={msg.case_study_verification()}
              items={item.verification}
            />
          )}
          <ListSection title={msg.case_study_outcome()} items={item.outcome} />
          {item.limitations && (
            <ListSection
              title={msg.case_study_limitations()}
              items={item.limitations}
            />
          )}
          {item.futureImprovements && (
            <ListSection
              title={msg.case_study_future()}
              items={item.futureImprovements}
            />
          )}

          <Reveal>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight">
              {msg.case_study_takeaways()}
            </h2>
            <ul className="space-y-3">
              {item.takeaways.map((t) => (
                <li key={t} className="flex gap-3 text-muted-foreground">
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-brand"
                    aria-hidden
                  />
                  <span className="text-pretty">{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {(relatedProjects.length > 0 || relatedCases.length > 0) && (
            <Reveal>
              <h2 className="mb-4 text-2xl font-semibold tracking-tight">
                {msg.case_study_related()}
              </h2>
              <div className="space-y-4">
                {relatedProjects.length > 0 && (
                  <div>
                    <p className="eyebrow mb-2">
                      {msg.case_study_related_projects()}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {relatedProjects.map((p) => (
                        <Link
                          key={p.slug}
                          to="/works/$wordSlug"
                          params={{ wordSlug: p.slug }}
                          className="rounded-full border px-3 py-1.5 text-sm hover:border-foreground/40"
                        >
                          {p.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
                {relatedCases.length > 0 && (
                  <div>
                    <p className="eyebrow mb-2">
                      {msg.case_study_related_cases()}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {relatedCases.map((c) => (
                        <Link
                          key={c.slug}
                          to="/case-studies/$slug"
                          params={{ slug: c.slug }}
                          className="rounded-full border px-3 py-1.5 text-sm hover:border-foreground/40"
                        >
                          {c.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          )}

          <Reveal>
            <div className="rounded-2xl border bg-card p-6">
              <h2 className="text-xl font-semibold tracking-tight">
                {msg.case_study_cta_title()}
              </h2>
              <p className="mt-2 text-muted-foreground">
                {msg.case_study_cta_body()}
              </p>
              <Link
                to="/contact"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
              >
                {msg.case_study_cta_action()}{" "}
                <ArrowRight className="size-3.5 rtl:-scale-x-100" />
              </Link>
            </div>
          </Reveal>

          <Reveal>
            <Separator />
            <nav
              aria-label="More case studies"
              className="mt-8 flex items-stretch justify-between gap-4"
            >
              <Link
                to="/case-studies/$slug"
                params={{ slug: prev.slug }}
                className="group flex max-w-[48%] flex-col gap-1 text-start"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <ArrowLeft size={12} />
                  {msg.case_prev()}
                </span>
                <span className="text-sm font-medium transition-colors group-hover:text-brand">
                  {prev.title}
                </span>
              </Link>
              <Link
                to="/case-studies/$slug"
                params={{ slug: next.slug }}
                className="group flex max-w-[48%] flex-col items-end gap-1 text-end"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  {msg.case_next()}
                  <ArrowRight size={12} />
                </span>
                <span className="text-sm font-medium transition-colors group-hover:text-brand">
                  {next.title}
                </span>
              </Link>
            </nav>
          </Reveal>
        </div>
      </div>
    </article>
  );
}

function Tldr({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border bg-muted/30 p-4">
      <p className="eyebrow mb-1">{label}</p>
      <p className="text-sm text-muted-foreground text-pretty">{value}</p>
    </div>
  );
}

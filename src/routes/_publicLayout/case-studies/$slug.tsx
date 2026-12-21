import * as msg from "#paraglide/messages";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { DotGrid } from "#/components/fx/dot-grid";
import { LottieGraphic } from "#/components/lottie-graphic";
import { Reveal, RiseGroup, RiseItem } from "#/components/motion/reveal";
import { Badge } from "#/components/ui/badge";
import { Card, CardContent } from "#/components/ui/card";
import { Separator } from "#/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "#/components/ui/table";
import { TechBadge } from "#/components/ui/tech-badge";
import { CASE_STUDIES } from "#/constant/contents/case-studies";
import type { CaseStudySection } from "#/constant/contents/case-studies/types";
import { PROJECTS } from "#/constant/contents/projects";
import { pageMetadata } from "#/lib/build-metadata";
import { articleJsonLD, breadcrumbJsonLD, webPageJsonLD } from "#/lib/json-ld";

export const Route = createFileRoute("/_publicLayout/case-studies/$slug")({
  loader: ({ params }) => {
    const item = CASE_STUDIES.find((c) => c.slug === params.slug);
    if (!item) throw notFound();
    const all = CASE_STUDIES;
    const idx = all.findIndex((c) => c.slug === item.slug);
    const prev = all[(idx - 1 + all.length) % all.length] ?? item;
    const next = all[(idx + 1) % all.length] ?? item;
    return { item, prev, next };
  },
  head: ({ match, loaderData }) => {
    const title = loaderData?.item.title ?? msg.nav_case_studies();
    const description =
      loaderData?.item.summary ?? msg.case_studies_page_summary();
    const item = loaderData?.item;
    return pageMetadata({
      title,
      description,
      keywords: item
        ? [
            item.title,
            item.category,
            item.caseStudyType,
            ...item.technologies.map((t) =>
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
        ...(item
          ? [
              articleJsonLD({
                pathname: match.pathname,
                headline: item.title,
                description: item.summary,
                keywords: [
                  item.category,
                  item.caseStudyType,
                  ...item.technologies.map((t) =>
                    typeof t === "string" ? t : t.name
                  ),
                ],
              }),
            ]
          : []),
      ],
    });
  },
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const { item, prev, next } = Route.useLoaderData();
  const relatedProjects = PROJECTS.filter((p) =>
    item.relatedProjects.includes(p.slug)
  );
  const relatedCases = CASE_STUDIES.filter((c) =>
    (item.relatedCaseStudies ?? []).includes(c.slug)
  );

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

function ProseSection({
  title,
  paragraphs,
}: {
  title: string;
  paragraphs: Array<string>;
}) {
  return (
    <Reveal>
      <h2 className="mb-4 text-2xl font-semibold tracking-tight">{title}</h2>
      <div className="space-y-4 text-muted-foreground">
        {paragraphs.map((p) => (
          <p key={p.slice(0, 40)} className="text-pretty">
            {p}
          </p>
        ))}
      </div>
    </Reveal>
  );
}

function ListSection({
  title,
  items,
}: {
  title: string;
  items: Array<string>;
}) {
  return (
    <Reveal>
      <h2 className="mb-4 text-2xl font-semibold tracking-tight">{title}</h2>
      <ul className="list-disc space-y-3 pl-5 text-muted-foreground marker:text-border">
        {items.map((it) => (
          <li key={it.slice(0, 40)} className="text-pretty">
            {it}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

function ArchDiagram({ name }: { name: string }) {
  // simple reusable SVG diagrams by name
  if (name === "websocket-redis") return <WebsocketRedisDiagram />;
  return null;
}

function WebsocketRedisDiagram() {
  return (
    <figure className="my-6 overflow-x-auto rounded-2xl border bg-muted/30 p-4">
      <svg
        viewBox="0 0 760 260"
        role="img"
        aria-label="WebSocket scaling with Redis adapter"
        className="min-w-140 w-full h-auto"
      >
        <defs>
          <marker
            id="arr"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="4"
            orient="auto"
          >
            <path d="M0,0 L8,4 L0,8 z" fill="currentColor" />
          </marker>
        </defs>
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          className="text-foreground/70"
        >
          <rect x="20" y="90" width="110" height="60" rx="10" />
          <text
            x="75"
            y="125"
            textAnchor="middle"
            fontSize="13"
            fill="currentColor"
            stroke="none"
          >
            Clients
          </text>
          <rect x="180" y="90" width="120" height="60" rx="10" />
          <text
            x="240"
            y="118"
            textAnchor="middle"
            fontSize="13"
            fill="currentColor"
            stroke="none"
          >
            Load balancer
          </text>
          <text
            x="240"
            y="136"
            textAnchor="middle"
            fontSize="10"
            fill="currentColor"
            stroke="none"
          >
            (sticky sessions)
          </text>
          <rect x="360" y="30" width="140" height="60" rx="10" />
          <text
            x="430"
            y="65"
            textAnchor="middle"
            fontSize="13"
            fill="currentColor"
            stroke="none"
          >
            Socket.IO A
          </text>
          <rect x="360" y="150" width="140" height="60" rx="10" />
          <text
            x="430"
            y="185"
            textAnchor="middle"
            fontSize="13"
            fill="currentColor"
            stroke="none"
          >
            Socket.IO B
          </text>
          <rect x="580" y="90" width="140" height="60" rx="10" />
          <text
            x="650"
            y="118"
            textAnchor="middle"
            fontSize="13"
            fill="currentColor"
            stroke="none"
          >
            Redis
          </text>
          <text
            x="650"
            y="136"
            textAnchor="middle"
            fontSize="10"
            fill="currentColor"
            stroke="none"
          >
            Pub/Sub adapter
          </text>
          <line x1="130" y1="120" x2="178" y2="120" markerEnd="url(#arr)" />
          <line x1="300" y1="110" x2="358" y2="70" markerEnd="url(#arr)" />
          <line x1="300" y1="130" x2="358" y2="170" markerEnd="url(#arr)" />
          <line x1="500" y1="65" x2="578" y2="105" markerEnd="url(#arr)" />
          <line x1="500" y1="175" x2="578" y2="135" markerEnd="url(#arr)" />
          <line x1="578" y1="115" x2="502" y2="75" markerEnd="url(#arr)" />
          <line x1="578" y1="125" x2="502" y2="165" markerEnd="url(#arr)" />
        </g>
      </svg>
      <figcaption className="mt-2 text-center text-xs text-muted-foreground">
        Events propagate across instances via Redis Pub/Sub; the database (not
        shown) stores durable message history.
      </figcaption>
    </figure>
  );
}

function SectionBlock({ section }: { section: CaseStudySection }) {
  switch (section.type) {
    case "prose":
      return <ProseSection title={section.title} paragraphs={section.body} />;
    case "list":
      return (
        <Reveal>
          <h2 className="mb-4 text-2xl font-semibold tracking-tight">
            {section.title}
          </h2>
          {section.intro && (
            <p className="mb-3 text-muted-foreground text-pretty">
              {section.intro}
            </p>
          )}
          <ul className="list-disc space-y-3 pl-5 text-muted-foreground marker:text-border">
            {section.items.map((it) => (
              <li key={it.slice(0, 40)} className="text-pretty">
                {it}
              </li>
            ))}
          </ul>
        </Reveal>
      );
    case "code":
      return (
        <Reveal>
          <h2 className="mb-4 text-2xl font-semibold tracking-tight">
            {section.title}
          </h2>
          {section.intro && (
            <p className="mb-3 text-muted-foreground text-pretty">
              {section.intro}
            </p>
          )}
          <pre className="whitespace-pre-wrap wrap-break-word rounded-xl border bg-muted/40 p-4 text-sm leading-relaxed">
            <code className={`language-${section.language}`}>
              {section.code}
            </code>
          </pre>
          {section.caption && (
            <p className="mt-2 text-xs text-muted-foreground">
              {section.caption}
            </p>
          )}
        </Reveal>
      );
    case "architecture":
      return (
        <Reveal>
          <h2 className="mb-4 text-2xl font-semibold tracking-tight">
            {section.title}
          </h2>
          {section.intro && (
            <p className="mb-3 text-muted-foreground text-pretty">
              {section.intro}
            </p>
          )}
          <ArchDiagram name={section.diagram} />
          {section.caption && (
            <p className="mt-2 text-xs text-muted-foreground">
              {section.caption}
            </p>
          )}
        </Reveal>
      );
    case "decision":
      return (
        <section>
          <Reveal>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight">
              {section.title}
            </h2>
          </Reveal>
          <div className="space-y-8">
            {section.decisions.map((d) => (
              <Reveal key={d.title}>
                <div className="border-s-2 ps-5">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {d.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    <span className="font-medium text-foreground/90">
                      Chosen:{" "}
                    </span>
                    {d.chosen}
                  </p>
                  <p className="mt-2 text-muted-foreground">
                    <span className="font-medium text-foreground/90">
                      Why:{" "}
                    </span>
                    {d.why}
                  </p>
                  {d.alternatives && (
                    <p className="mt-2 text-muted-foreground">
                      <span className="font-medium text-foreground/90">
                        Alternatives:{" "}
                      </span>
                      {d.alternatives}
                    </p>
                  )}
                  {d.advantages && d.advantages.length > 0 && (
                    <p className="mt-2 text-muted-foreground">
                      <span className="font-medium text-foreground/90">
                        Advantages:{" "}
                      </span>
                      {d.advantages.join("; ")}
                    </p>
                  )}
                  {d.disadvantages && d.disadvantages.length > 0 && (
                    <p className="mt-2 text-muted-foreground">
                      <span className="font-medium text-foreground/90">
                        Disadvantages:{" "}
                      </span>
                      {d.disadvantages.join("; ")}
                    </p>
                  )}
                  {d.tradeoff && (
                    <p className="mt-3 text-[15px] text-muted-foreground">
                      <span className="font-medium text-brand">
                        Trade-off:{" "}
                      </span>
                      {d.tradeoff}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      );
    case "comparison":
      return (
        <Reveal>
          <h2 className="mb-4 text-2xl font-semibold tracking-tight">
            {section.title}
          </h2>
          {section.intro && (
            <p className="mb-3 text-muted-foreground text-pretty">
              {section.intro}
            </p>
          )}
          <div className="overflow-hidden rounded-md border">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  {section.columns.map((c) => (
                    <TableHead key={c} className="px-4 py-3 text-start">
                      {c}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {section.rows.map((row) => (
                  <TableRow key={row.join("|")}>
                    {row.map((cell) => (
                      <TableCell key={cell} className="px-4 py-3 align-top">
                        {cell}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Reveal>
      );
    case "callout":
      return (
        <Reveal>
          <div
            className={`rounded-2xl border p-5 ${section.tone === "warning" ? "border-amber-500/30 bg-amber-500/5" : "bg-muted/30"}`}
          >
            <p className="eyebrow mb-2">{section.title}</p>
            <p className="text-sm text-muted-foreground text-pretty">
              {section.body}
            </p>
          </div>
        </Reveal>
      );
  }
}

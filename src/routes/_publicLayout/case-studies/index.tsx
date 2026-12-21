import { useState } from "react";

import * as msg from "#paraglide/messages";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Reveal } from "#/components/motion/reveal";
import { PageHero } from "#/components/sections/page-hero";
import { Badge } from "#/components/ui/badge";
import { TechBadge } from "#/components/ui/tech-badge";
import {
  CASE_STUDIES,
  CASE_STUDY_CATEGORIES,
} from "#/constant/contents/case-studies";
import type { CaseStudy } from "#/constant/contents/case-studies/types";
import { pageMetadata } from "#/lib/build-metadata";
import { breadcrumbJsonLD, itemListJsonLD, webPageJsonLD } from "#/lib/json-ld";

export const Route = createFileRoute("/_publicLayout/case-studies/")({
  head: ({ match }) => {
    return pageMetadata({
      title: msg.case_studies_page_title(),
      description: msg.case_studies_page_description(),
      alternates: { canonical: match.pathname },
      jsonLd: [
        webPageJsonLD({
          pathname: match.pathname,
          name: msg.case_studies_page_heading(),
          description: msg.case_studies_page_summary(),
          type: "CollectionPage",
        }),
        breadcrumbJsonLD(match.pathname, msg.nav_case_studies()),
        itemListJsonLD({
          pathname: match.pathname,
          name: msg.case_studies_page_heading(),
          type: "TechArticle",
          items: CASE_STUDIES.map((c) => ({
            name: c.title,
            description: c.summary,
            pathname: `/case-studies/${c.slug}`,
          })),
        }),
      ],
    });
  },
  component: CaseStudiesPage,
});

function CaseStudiesPage() {
  const [filter, setFilter] = useState<string>("all");
  const cats = CASE_STUDY_CATEGORIES.filter((c) =>
    CASE_STUDIES.some((x) => x.categoryId === c.value)
  );
  const items =
    filter === "all"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.categoryId === filter);

  return (
    <>
      <PageHero
        title={msg.case_studies_page_heading()}
        summary={msg.case_studies_page_summary()}
      />
      <div className="wrap pb-20 space-y-10">
        <div
          className="flex flex-wrap gap-2"
          aria-label={msg.case_studies_filter_all()}
        >
          <FilterBtn active={filter === "all"} onClick={() => setFilter("all")}>
            {msg.case_studies_filter_all()}
          </FilterBtn>
          {cats.map((c) => (
            <FilterBtn
              key={c.value}
              active={filter === c.value}
              onClick={() => setFilter(c.value)}
            >
              {c.label}
            </FilterBtn>
          ))}
        </div>
        <div className="divide-y border-t" dir="ltr">
          {items.map((c, i) => (
            <Reveal key={c.slug} delay={i * 40}>
              <CaseStudyRow item={c} />
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}

function FilterBtn({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${active ? "bg-foreground text-background border-foreground" : "text-muted-foreground hover:text-foreground hover:border-foreground/40"}`}
    >
      {children}
    </button>
  );
}

function CaseStudyRow({ item }: { item: CaseStudy }) {
  return (
    <Link
      to="/case-studies/$slug"
      params={{ slug: item.slug }}
      className="group grid gap-3 px-2 py-6 outline-none transition-colors hover:bg-card/70 focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:grid-cols-[1fr_auto] sm:gap-10"
    >
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="eyebrow">{item.category}</p>
          <Badge variant="outline">{item.caseStudyType}</Badge>
        </div>
        <h2 className="mt-2 text-xl font-semibold tracking-tight">
          {item.title}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground text-pretty">
          {item.summary}
        </p>
        <p dir="ltr" className="mt-3 flex flex-wrap items-center gap-2">
          {item.technologies.slice(0, 4).map((t) => {
            const name = typeof t === "string" ? t : t.name;
            const slug = typeof t === "string" ? null : t.slug;
            return <TechBadge key={name} name={name} slug={slug} />;
          })}
        </p>
      </div>
      <div className="flex items-end sm:items-center">
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand">
          {msg.case_study_read()}
          <ArrowRight
            aria-hidden
            className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}

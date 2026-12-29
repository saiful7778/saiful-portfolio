import * as msg from "#paraglide/messages";
import { createFileRoute, Link } from "@tanstack/react-router";
import { cn } from "cn";
import { ArrowRight, LayoutGrid, List } from "lucide-react";
import { z } from "zod";

import { Spotlight } from "#/components/fx/spotlight";
import { LottieGraphic } from "#/components/lottie-graphic";
import { Reveal } from "#/components/motion/reveal";
import { PageHero } from "#/components/sections/page-hero";
import { Badge } from "#/components/ui/badge";
import { TechBadge } from "#/components/ui/tech-badge";
import type { CaseStudyItemType } from "#/features/case-study/caseStudy.schema";
import { useSearchFilter } from "#/hooks/use-search-filter";
import { pageMetadata } from "#/lib/build-metadata";
import { breadcrumbJsonLD, itemListJsonLD, webPageJsonLD } from "#/lib/json-ld";
import { orpcTQClient } from "#/oRPC/orpc";

export const Route = createFileRoute("/_publicLayout/case-studies/")({
  validateSearch: z.object({
    category: z.string().optional().default("all"),
    view: z.enum(["list", "card"]).optional().default("card"),
  }),
  loaderDeps: ({ search }) => ({ category: search.category }),
  loader: async ({ context: { queryClient }, deps }) => {
    const [list, categories] = await Promise.all([
      queryClient.query(
        orpcTQClient.caseStudy.list.queryOptions({
          input: {
            limit: 100,
            filter:
              deps.category === "all"
                ? undefined
                : { categoryId: [deps.category] },
          },
          select: ({ data }) => data,
        })
      ),
      queryClient.query(
        orpcTQClient.caseStudy.categories.queryOptions({
          select: ({ data }) => data,
        })
      ),
    ]);
    return { ...list, categories };
  },
  head: ({ match, loaderData }) => {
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
          items: (loaderData?.data ?? []).map((c) => ({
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
  const { filters, setFilters } = useSearchFilter(
    "/_publicLayout/case-studies/"
  );
  const { data, categories } = Route.useLoaderData();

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
          <FilterBtn
            active={filters.category === "all"}
            onClick={() =>
              setFilters({ category: undefined }, { replace: true })
            }
          >
            {msg.case_studies_filter_all()}
          </FilterBtn>
          {categories.map((c) => (
            <FilterBtn
              key={c.value}
              active={filters.category === c.value}
              onClick={() =>
                setFilters({ category: c.value }, { replace: true })
              }
            >
              {c.label}
            </FilterBtn>
          ))}
        </div>
        <div
          className="inline-flex items-center rounded-full border p-1"
          role="group"
          aria-label={msg.case_studies_view_label()}
        >
          <ViewBtn
            active={filters.view === "list"}
            onClick={() => setFilters({ view: "list" }, { replace: true })}
            label={msg.case_studies_view_list()}
          >
            <List aria-hidden className="size-4" />
          </ViewBtn>
          <ViewBtn
            active={filters.view === "card"}
            onClick={() => setFilters({ view: "card" }, { replace: true })}
            label={msg.case_studies_view_card()}
          >
            <LayoutGrid aria-hidden className="size-4" />
          </ViewBtn>
        </div>

        {filters.view === "list" ? (
          <div className="divide-y border-t" dir="ltr">
            {data.map((c, i) => (
              <Reveal key={c.slug} delay={i * 40}>
                <CaseStudyRow item={c} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" dir="ltr">
            {data.map((c, i) => (
              <Reveal key={c.slug} delay={i * 40} className="h-full">
                <CaseStudyCard item={c} />
              </Reveal>
            ))}
          </div>
        )}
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
      className={cn(
        "rounded-full border px-3 py-1.5 text-sm transition-colors",
        active
          ? "bg-foreground text-background border-foreground"
          : "text-muted-foreground hover:text-foreground hover:border-foreground/40"
      )}
    >
      {children}
    </button>
  );
}

function ViewBtn({
  active,
  onClick,
  label,
  children,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-full transition-colors",
        active
          ? "bg-foreground text-background"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      {children}
    </button>
  );
}

function CaseStudyRow({ item }: { item: CaseStudyItemType }) {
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

function CaseStudyCard({ item }: { item: CaseStudyItemType }) {
  return (
    <Spotlight className="h-full rounded-xl">
      <Link
        to="/case-studies/$slug"
        params={{ slug: item.slug }}
        className="group flex h-full flex-col rounded-xl border bg-card p-5 outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        <div className="flex flex-wrap items-center gap-2">
          <p className="eyebrow">{item.category}</p>
          <Badge variant="outline">{item.caseStudyType}</Badge>
        </div>
        <div className="shrink-0 my-10">
          <LottieGraphic
            data={item.lottieIconData}
            containerClassName="max-h-30 h-30"
          />
        </div>
        <h2 className="text-lg font-semibold tracking-tight text-balance">
          {item.title}
        </h2>
        <p className="text-sm mb-2 text-muted-foreground text-pretty">
          {item.summary}
        </p>
        <p dir="ltr" className="flex mt-auto flex-wrap items-center gap-2">
          {item.technologies.slice(0, 4).map((t) => {
            const name = typeof t === "string" ? t : t.name;
            const slug = typeof t === "string" ? null : t.slug;
            return <TechBadge key={name} name={name} slug={slug} />;
          })}
        </p>
        <div className="flex items-center mt-4 gap-1.5 text-sm font-medium text-brand">
          {msg.case_study_read()}
          <ArrowRight
            aria-hidden
            className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
          />
        </div>
      </Link>
    </Spotlight>
  );
}

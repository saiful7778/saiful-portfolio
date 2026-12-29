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
import { Card } from "#/components/ui/card";
import { TechBadge } from "#/components/ui/tech-badge";
import { TechLogo } from "#/components/ui/tech-logo";
import type { ProjectItemType } from "#/features/project/project.schema";
import { useSearchFilter } from "#/hooks/use-search-filter";
import { pageMetadata } from "#/lib/build-metadata";
import { breadcrumbJsonLD, itemListJsonLD, webPageJsonLD } from "#/lib/json-ld";
import { orpcTQClient } from "#/oRPC/orpc";

export const Route = createFileRoute("/_publicLayout/works/")({
  validateSearch: z.object({
    view: z.enum(["list", "card"]).optional().default("list"),
  }),
  loader: async ({ context: { queryClient } }) => {
    const [list, experiences] = await Promise.all([
      queryClient.query(
        orpcTQClient.project.list.queryOptions({
          input: { limit: 100 },
          select: ({ data }) => data,
        })
      ),
      queryClient.query(
        orpcTQClient.project.experiences.queryOptions({
          select: ({ data }) => data,
        })
      ),
    ]);
    return { ...list, experiences };
  },
  head: ({ match, loaderData }) =>
    pageMetadata({
      title: msg.work_page_title(),
      description: msg.work_page_description(),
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
          items: (loaderData?.data ?? []).map((p) => ({
            name: p.title,
            description: p.summary,
            pathname: `/works/${p.slug}`,
          })),
        }),
      ],
    }),
  component: WorkPage,
});

const KIND_LABEL: Record<string, () => string> = {
  client: () => msg.work_type_client(),
  personal: () => msg.work_type_personal(),
  product: () => msg.work_type_product(),
  "open-source": () => msg.work_type_open_source(),
  experiment: () => msg.work_type_experiment(),
};

function WorkPage() {
  const { data: projects, experiences } = Route.useLoaderData();
  const { filters, setFilters } = useSearchFilter("/_publicLayout/works/");
  const groups: Array<{
    id: string;
    label: () => string;
    items: Array<ProjectItemType>;
  }> = [
    {
      id: "client",
      label: () => msg.work_filter_client(),
      items: projects.filter((p) => p.kind === "client"),
    },
    {
      id: "personal",
      label: () => msg.work_filter_personal(),
      items: projects.filter((p) => p.kind === "personal"),
    },
    {
      id: "product",
      label: () => msg.work_filter_product(),
      items: projects.filter((p) => p.kind === "product"),
    },
    {
      id: "open-source",
      label: () => msg.work_filter_open_source(),
      items: projects.filter((p) => p.kind === "open-source"),
    },
    {
      id: "experiment",
      label: () => msg.work_filter_experiment(),
      items: projects.filter((p) => p.kind === "experiment"),
    },
  ].filter((g) => g.items.length > 0);

  return (
    <>
      <PageHero
        title={msg.work_page_heading()}
        summary={msg.work_page_summary()}
      />

      <div className="wrap flex justify-end pb-8">
        <div
          className="inline-flex items-center rounded-full border p-1"
          role="group"
          aria-label={msg.work_view_label()}
        >
          <ViewBtn
            active={filters.view === "list"}
            onClick={() => setFilters({ view: "list" }, { replace: true })}
            label={msg.work_view_list()}
          >
            <List aria-hidden className="size-4" />
          </ViewBtn>
          <ViewBtn
            active={filters.view === "card"}
            onClick={() => setFilters({ view: "card" }, { replace: true })}
            label={msg.work_view_card()}
          >
            <LayoutGrid aria-hidden className="size-4" />
          </ViewBtn>
        </div>
      </div>

      <div className="space-y-30 wrap pb-20">
        {groups.map((g) => (
          <section key={g.id} aria-labelledby={`work-${g.id}`}>
            <div className="space-y-2 border-b pb-2">
              <h2 id={`work-${g.id}`} className="eyebrow">
                {g.label()}
              </h2>
            </div>
            {filters.view === "list" ? (
              <div className="divide-y border-b">
                {g.items.map((p, i) => (
                  <Reveal key={p.slug} delay={i * 70}>
                    <ProjectRow project={p} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="grid gap-4 pt-4 sm:grid-cols-2 lg:grid-cols-3">
                {g.items.map((p, i) => (
                  <Reveal key={p.slug} delay={i * 70} className="h-full">
                    <ProjectCard project={p} />
                  </Reveal>
                ))}
              </div>
            )}
          </section>
        ))}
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
            {experiences.map((e, i) => (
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

function ProjectRow({ project }: { project: ProjectItemType }) {
  const label = (KIND_LABEL[project.kind] ?? (() => project.kindLabel))();
  return (
    <Link
      to="/works/$wordSlug"
      params={{ wordSlug: project.slug }}
      className="group grid gap-3 px-2 py-6 outline-none transition-colors hover:bg-card/70 focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:grid-cols-[1fr_auto] sm:gap-10"
    >
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="eyebrow">{label}</p>
          <Badge variant="outline">{project.status}</Badge>
          {project.period && (
            <span className="text-xs text-muted-foreground">
              {project.period}
            </span>
          )}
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
          {msg.work_view_project()}
          <ArrowRight
            aria-hidden
            className="size-3.5 transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}

function ProjectCard({ project }: { project: ProjectItemType }) {
  const label = (KIND_LABEL[project.kind] ?? (() => project.kindLabel))();
  return (
    <Spotlight className="h-full rounded-xl">
      <Link
        to="/works/$wordSlug"
        params={{ wordSlug: project.slug }}
        className="group flex h-full flex-col rounded-xl border bg-card p-5 outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        <div className="flex flex-wrap items-center gap-2">
          <p className="eyebrow">{label}</p>
          <Badge variant="outline">{project.status}</Badge>
        </div>
        <div className="shrink-0 my-10">
          <LottieGraphic
            data={project.lottieIconData}
            containerClassName="max-h-30 h-30"
          />
        </div>
        <h3 className="text-lg font-semibold tracking-tight text-balance">
          {project.title}
        </h3>
        <p className="text-sm mb-2 text-muted-foreground text-pretty">
          {project.summary}
        </p>
        <p dir="ltr" className="flex mt-auto flex-wrap items-center gap-2">
          {project.stack.slice(0, 4).map((it) => {
            const name = typeof it === "string" ? it : it.name;
            const slug = typeof it === "string" ? null : it.slug;
            return <TechBadge key={name} name={name} slug={slug} />;
          })}
        </p>
        <div className="flex items-center mt-4 gap-1.5 text-sm font-medium text-brand">
          {msg.work_view_project()}
          <ArrowRight
            aria-hidden
            className="size-3.5 transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
          />
        </div>
      </Link>
    </Spotlight>
  );
}

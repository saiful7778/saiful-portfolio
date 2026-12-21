import * as msg from "#paraglide/messages";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Minus } from "lucide-react";

import { DotGrid } from "#/components/fx/dot-grid";
import { Magnetic } from "#/components/fx/magnetic";
import { Reveal, RiseGroup, RiseItem } from "#/components/motion/reveal";
import { Section } from "#/components/Section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "#/components/ui/accordion";
import { Button } from "#/components/ui/button";
import { Card, CardContent, CardHeader } from "#/components/ui/card";
import { TechBadge } from "#/components/ui/tech-badge";
import { SERVICE_DETAILS } from "#/constant/contents/service-details";
import type {
  ServiceDetail,
  ServiceGroup,
  ServiceSection,
} from "#/constant/contents/service-details";
import { pageMetadata } from "#/lib/build-metadata";
import {
  breadcrumbJsonLD,
  faqJsonLD,
  serviceJsonLD,
  webPageJsonLD,
} from "#/lib/json-ld";
import { formatNumber } from "#/utils/formatNumber";

export const Route = createFileRoute("/_publicLayout/services/$serviceSlug")({
  loader: ({ params }) => {
    const service = SERVICE_DETAILS().find(
      (item) => item.slug === params.serviceSlug
    );
    if (!service) throw notFound();
    return { service };
  },
  head: ({ match, loaderData }) => {
    const service = loaderData?.service;
    const name = service?.name ?? msg.nav_services();
    const description = service?.meta.description ?? msg.nav_services_summary();
    return pageMetadata({
      title: { absolute: service?.meta.title ?? msg.nav_services() },
      description,
      keywords: service
        ? [
            service.name,
            service.eyebrow,
            "Saiful Islam Rafi",
            "web development service",
          ]
        : undefined,
      alternates: { canonical: match.pathname },
      jsonLd: [
        webPageJsonLD({
          pathname: match.pathname,
          name,
          description,
          type: "WebPage",
        }),
        breadcrumbJsonLD(match.pathname, name, {
          pathname: "/services",
          name: msg.nav_services(),
        }),
        ...(service
          ? [
              serviceJsonLD({
                pathname: match.pathname,
                name: service.name,
                description,
                serviceType: service.name,
              }),
              faqJsonLD(service.faqs),
            ]
          : []),
      ],
    });
  },
  component: ServicePage,
});

function ServicePage() {
  const { service } = Route.useLoaderData();
  const related = SERVICE_DETAILS().filter((item) =>
    service.related.includes(item.slug)
  );

  return (
    <article>
      <header className="wrap relative isolate pb-12 pt-28 sm:pt-32">
        <DotGrid />
        <RiseGroup>
          <RiseItem>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft aria-hidden className="size-3.5 rtl:-scale-x-100" />
              {msg.service_detail_back()}
            </Link>
          </RiseItem>
          <RiseItem as="p" className="eyebrow mt-8">
            {service.eyebrow}
          </RiseItem>
          <RiseItem
            as="h1"
            className="mt-3 max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
          >
            {service.title}
          </RiseItem>
          {service.lead.map((paragraph) => (
            <RiseItem
              as="p"
              key={paragraph}
              className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg"
            >
              {paragraph}
            </RiseItem>
          ))}
          <RiseItem className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Button
                variant="glow"
                size="lg"
                className="h-11 rounded-full px-6"
                nativeButton={false}
                render={<Link to="/contact" />}
              >
                {service.ctaPrimary}
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform duration-200 rtl:-scale-x-100"
                />
              </Button>
            </Magnetic>
            <Button
              variant="outline"
              size="lg"
              className="h-11 rounded-full px-6"
              nativeButton={false}
              render={<Link to="/works" />}
            >
              {service.ctaSecondary}
            </Button>
          </RiseItem>
        </RiseGroup>
      </header>

      <Problem problem={service.problem} />

      {service.sections.map((section) => (
        <SectionBlock key={section.title} section={section} />
      ))}

      <Section
        eyebrow={msg.faq_title()}
        title={msg.faq_section_title()}
        className="border-t"
      >
        <Reveal>
          <Card>
            <CardContent>
              <Accordion multiple defaultValue={["q0"]}>
                {service.faqs.map((faq, index) => (
                  <AccordionItem key={faq.q} value={`q${index}`}>
                    <AccordionTrigger>{faq.q}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </Reveal>
      </Section>

      {related.length > 0 && (
        <Section
          eyebrow={msg.service_detail_related_eyebrow()}
          title={msg.service_detail_related_title()}
          className="border-t"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            {related.map((item) => (
              <Reveal key={item.slug}>
                <Link
                  to="/services/$serviceSlug"
                  params={{ serviceSlug: item.slug }}
                  className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <Card className="h-full transition-colors group-hover:ring-brand/40">
                    <CardHeader>
                      <h3 className="text-lg font-semibold tracking-tight transition-colors group-hover:text-brand">
                        {item.name}
                      </h3>
                      <p className="text-sm text-muted-foreground text-pretty">
                        {item.meta.description}
                      </p>
                    </CardHeader>
                  </Card>
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <section className="border-t py-16 sm:py-20">
        <div className="wrap">
          <Reveal>
            <div className="rounded-3xl border bg-muted/40 p-7 sm:p-10">
              <h2 className="max-w-3xl text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                {service.cta.title}
              </h2>
              <p className="mt-4 max-w-2xl text-muted-foreground text-pretty">
                {service.cta.body}
              </p>
              <Magnetic>
                <Button
                  variant="glow"
                  size="lg"
                  className="mt-7 h-11 rounded-full px-6"
                  nativeButton={false}
                  render={<Link to="/contact" />}
                >
                  {service.cta.label}
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform duration-200 rtl:-scale-x-100"
                  />
                </Button>
              </Magnetic>
              <p className="mt-9 max-w-3xl border-t pt-6 text-sm text-muted-foreground text-pretty">
                {msg.service_detail_trust()}
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </article>
  );
}

function Problem({ problem }: { problem: ServiceDetail["problem"] }) {
  return (
    <Section title={problem.title} className="border-t">
      {problem.intro && (
        <Reveal>
          <p className="mb-8 max-w-2xl text-muted-foreground text-pretty">
            {problem.intro}
          </p>
        </Reveal>
      )}
      <Reveal>
        <Card>
          <CardContent>
            <ul className="grid gap-3 sm:grid-cols-2">
              {problem.points.map((point) => (
                <li
                  key={point}
                  className="flex gap-2.5 text-sm text-foreground/90"
                >
                  <Minus
                    aria-hidden
                    className="mt-1 size-4 shrink-0 text-muted-foreground"
                  />
                  <span className="text-pretty">{point}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </Reveal>
      {problem.closing && (
        <Reveal className="mt-8">
          <p className="max-w-2xl border-s-2 border-brand ps-5 text-pretty">
            {problem.closing}
          </p>
        </Reveal>
      )}
    </Section>
  );
}

function SectionBlock({ section }: { section: ServiceSection }) {
  const detailGroups = section.groups?.filter(
    (group) => group.body || group.techs
  );
  const listGroups = section.groups?.filter((group) => group.points);

  return (
    <Section title={section.title} className="border-t">
      {section.intro && (
        <Reveal>
          <p className="mb-8 max-w-2xl text-muted-foreground text-pretty">
            {section.intro}
          </p>
        </Reveal>
      )}

      {section.points && (
        <Reveal>
          <Card>
            <CardContent>
              <CheckList items={section.points} className="sm:grid-cols-2" />
            </CardContent>
          </Card>
        </Reveal>
      )}

      {section.groups && section.numbered && (
        <ol className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {section.groups.map((group, index) => (
            <li key={group.title} className="list-none bg-background">
              <Reveal delay={index * 60} className="h-full p-6">
                <p className="font-mono text-sm text-brand">
                  {formatNumber(index + 1).padStart(2, formatNumber(0))}
                </p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight">
                  {group.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground text-pretty">
                  {group.body}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      )}

      {section.groups &&
        !section.numbered &&
        listGroups &&
        listGroups.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2">
            {listGroups.map((group, index) => (
              <Reveal key={group.title} delay={(index % 2) * 60}>
                <Card className="h-full [--card-spacing:--spacing(6)]">
                  <CardHeader>
                    <h3 className="text-lg font-semibold tracking-tight">
                      {group.title}
                    </h3>
                  </CardHeader>
                  <CardContent>
                    <CheckList items={group.points ?? []} />
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        )}

      {!section.numbered && detailGroups && detailGroups.length > 0 && (
        <Reveal>
          <Card className="[--card-spacing:--spacing(7)]">
            <CardContent>
              <DefinitionGrid groups={detailGroups} />
            </CardContent>
          </Card>
        </Reveal>
      )}

      {section.closing && (
        <Reveal className="mt-8">
          <p className="max-w-2xl border-s-2 border-brand ps-5 text-sm text-muted-foreground text-pretty">
            {section.closing}
          </p>
        </Reveal>
      )}
    </Section>
  );
}

function CheckList({
  items,
  className,
}: {
  items: Array<string>;
  className?: string;
}) {
  return (
    <ul className={`grid gap-2.5 ${className ?? ""}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-sm text-foreground/90">
          <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand" />
          <span className="text-pretty">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function DefinitionGrid({ groups }: { groups: Array<ServiceGroup> }) {
  return (
    <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
      {groups.map((group) => (
        <div key={group.title}>
          <dt className="font-medium text-foreground">{group.title}</dt>
          <dd className="mt-1.5 text-sm text-muted-foreground text-pretty">
            {group.techs ? (
              <span className="flex flex-wrap gap-1.5">
                {group.techs.map((tech) => {
                  const name = typeof tech === "string" ? tech : tech.name;
                  return (
                    <TechBadge
                      key={name}
                      name={name}
                      slug={typeof tech === "string" ? undefined : tech.slug}
                    />
                  );
                })}
              </span>
            ) : (
              group.body
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

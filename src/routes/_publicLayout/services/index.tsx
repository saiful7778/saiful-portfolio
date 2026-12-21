import * as msg from "#paraglide/messages";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { m } from "motion/react";

import { DrawX } from "#/components/fx/draw";
import { Magnetic } from "#/components/fx/magnetic";
import { Spotlight } from "#/components/fx/spotlight";
import { Reveal, RiseItem } from "#/components/motion/reveal";
import { Section } from "#/components/Section";
import { PageHero } from "#/components/sections/page-hero";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "#/components/ui/accordion";
import { Button } from "#/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "#/components/ui/card";
import { FAQS } from "#/constant/contents/faqs";
import { GOOD_FITS } from "#/constant/contents/good-fit";
import { SERVICES } from "#/constant/contents/services";
import type { ServiceType } from "#/constant/contents/services";
import { WORK_PROCESSES } from "#/constant/contents/work";
import { pageMetadata } from "#/lib/build-metadata";
import {
  breadcrumbJsonLD,
  faqJsonLD,
  itemListJsonLD,
  webPageJsonLD,
} from "#/lib/json-ld";

export const Route = createFileRoute("/_publicLayout/services/")({
  head: ({ match }) =>
    pageMetadata({
      title: msg.service_page_title(),
      description: msg.service_page_description(),
      alternates: { canonical: match.pathname },
      jsonLd: [
        webPageJsonLD({
          pathname: match.pathname,
          name: msg.nav_services(),
          description: msg.nav_services_summary(),
        }),
        breadcrumbJsonLD(match.pathname, msg.nav_services()),
        faqJsonLD(FAQS()),
        itemListJsonLD({
          pathname: match.pathname,
          name: msg.nav_services(),
          type: "Service",
          items: SERVICES().map((s) => ({
            name: s.title,
            description: s.summary,
            pathname: s.slug ? `/services/${s.slug}` : `/services#${s.id}`,
          })),
        }),
      ],
    }),
  component: ServicesPage,
});

type ServiceCardProps = {
  service: ServiceType;
};

function ServiceCard({ service }: ServiceCardProps) {
  const card = (
    <Spotlight className="h-full rounded-2xl">
      <Card
        id={service.id}
        className="[--card-spacing:--spacing(7)] h-full transition-colors group-hover:ring-brand/40"
      >
        <CardHeader>
          <m.span
            aria-hidden
            className="flex size-12 items-center justify-center rounded-xl bg-brand/10 text-brand ring-1 ring-brand/20"
            whileHover={{ rotate: -8, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300, damping: 14 }}
          >
            <service.icon size={20} strokeWidth={1.75} />
          </m.span>
          <h2 className="text-xl font-semibold tracking-tight transition-colors group-hover:text-brand">
            {service.title}
          </h2>
          <p className="text-sm text-muted-foreground text-pretty">
            {service.summary}
          </p>
        </CardHeader>
        <CardContent className="h-full">
          <p className="eyebrow mb-3">{msg.services_what_you_get()}</p>
          <ul className="space-y-2.5">
            {service.gets.map((g) => (
              <li key={g} className="flex gap-2.5 text-sm text-foreground/90">
                <Check
                  className="mt-1 size-4 shrink-0 text-brand"
                  aria-hidden
                />
                <span className="text-pretty">{g}</span>
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter className="flex-wrap items-end justify-between gap-3">
          <p className="max-w-md text-sm text-muted-foreground">
            <span className="font-medium text-foreground">
              {`${msg.services_good_for()}: `}
            </span>
            {service.goodFor}
          </p>
        </CardFooter>
      </Card>
    </Spotlight>
  );

  if (!service.slug) return card;

  return (
    <Link
      to="/services/$serviceSlug"
      params={{ serviceSlug: service.slug }}
      className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      {card}
    </Link>
  );
}

function ServicesPage() {
  return (
    <>
      <PageHero title={msg.nav_services()} summary={msg.nav_services_summary()}>
        <RiseItem className="mt-8">
          <Magnetic>
            <Button
              variant="glow"
              size="lg"
              className="h-11 rounded-full px-6"
              nativeButton={false}
              render={<Link to="/contact" />}
            >
              {msg.nav_start()}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform duration-200 rtl:-scale-x-100 shrink-0 text-muted-foreground0"
              />
            </Button>
          </Magnetic>
        </RiseItem>
      </PageHero>

      <section className="wrap mb-20" aria-label={msg.services_list_label()}>
        <div className="grid gap-5 md:grid-cols-2">
          {SERVICES().map((s, i) => (
            <Reveal key={s.id} delay={(i % 2) * 80}>
              <ServiceCard service={s} />
            </Reveal>
          ))}
        </div>
      </section>

      <Section
        eyebrow={msg.services_process_eyebrow()}
        title={msg.services_process_title()}
        className="border-t"
      >
        <DrawX className="mb-6 hidden md:block" />
        <ol className="grid gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-5">
          {WORK_PROCESSES().map((s, i) => (
            <li key={s.step} className="list-none bg-background">
              <Reveal delay={i * 70} className="h-full p-6">
                <p className="font-mono text-sm text-brand">{s.step}</p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground text-pretty">
                  {s.body}
                </p>
                <p className="mt-4 text-sm ">
                  <span className="font-medium">
                    {msg.services_output_label()}
                  </span>
                  <span className="text-muted-foreground">{s.output}</span>
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        eyebrow={msg.services_fit_eyebrow()}
        title={msg.services_fit_title()}
        className="border-t"
      >
        <Reveal>
          <Card>
            <CardHeader>
              <CardTitle>
                <h3 className="text-lg font-semibold tracking-tight">
                  {msg.good_fit_title()}
                </h3>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {GOOD_FITS().map((g) => (
                  <li
                    key={g}
                    className="flex gap-2.5 text-sm text-foreground/90"
                  >
                    <Check
                      size={16}
                      className="mt-1 shrink-0 text-brand"
                      aria-hidden
                    />
                    <span className="text-pretty">{g}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </Reveal>
      </Section>

      <Section
        eyebrow={msg.faq_title()}
        title={msg.faq_section_title()}
        className="border-t"
      >
        <Reveal>
          <Card>
            <CardContent>
              <Accordion multiple defaultValue={["q0"]}>
                {FAQS().map((f, i) => (
                  <AccordionItem key={f.q} value={`q${i}`}>
                    <AccordionTrigger>{f.q}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </Reveal>
        <Reveal className="mt-10">
          <Magnetic>
            <Button
              variant="glow"
              size="lg"
              className="h-11 rounded-full px-6"
              nativeButton={false}
              render={<Link to="/contact" />}
            >
              {msg.nav_start()}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform duration-200 rtl:-scale-x-100 shrink-0 text-muted-foreground0"
              />
            </Button>
          </Magnetic>
        </Reveal>
      </Section>
    </>
  );
}

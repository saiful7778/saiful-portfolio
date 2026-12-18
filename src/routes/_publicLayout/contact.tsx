import * as msg from "#paraglide/messages";
import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";

import { GithubIcon } from "#/assets/icons/github-icon";
import { LinkedinIcon } from "#/assets/icons/linkedin-icon";
import { XIcon } from "#/assets/icons/x-icon";
import { Reveal } from "#/components/motion/reveal";
import { PageHero } from "#/components/sections/page-hero";
import { Button } from "#/components/ui/button";
import { Card } from "#/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "#/components/ui/field";
import { Input } from "#/components/ui/input";
import { Textarea } from "#/components/ui/textarea";
import { GITHUB_URL, LINKEDIN_URL, X_URL } from "#/constant";
import { pageMetadata } from "#/lib/build-metadata";
import { breadcrumbJsonLD, webPageJsonLD } from "#/lib/json-ld";

export const Route = createFileRoute("/_publicLayout/contact")({
  head: ({ match }) =>
    pageMetadata({
      title: { absolute: msg.contact_page_title() },
      alternates: { canonical: match.pathname },
      jsonLd: [
        webPageJsonLD({
          pathname: match.pathname,
          name: msg.nav_contact(),
          description: msg.nav_contact_summary(),
          type: "ContactPage",
        }),
        breadcrumbJsonLD(match.pathname, msg.nav_contact()),
      ],
    }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero title={msg.nav_contact()} summary={msg.nav_contact_summary()} />

      <section className="wrap grid gap-5 pb-20 md:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <Card className="h-full gap-0 p-7">
            <p className="eyebrow">{msg.contact_project_eyebrow()}</p>
            <h2 className="mt-3 text-xl font-semibold tracking-tight">
              {msg.contact_brief_title()}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {msg.contact_brief_note()}
            </p>
            <form className="mt-6">
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="name">{msg.contact_name()}</FieldLabel>
                  <Input id="name" autoComplete="name" required />
                </Field>
                <Field>
                  <FieldLabel htmlFor="email">{msg.contact_email()}</FieldLabel>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    required
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="phone">
                    {msg.contact_phone_optional()}
                  </FieldLabel>
                  <Input id="phone" type="tel" autoComplete="tel" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="subject">
                    {msg.contact_subject()}
                  </FieldLabel>
                  <Input id="subject" required />
                </Field>
                <Field>
                  <FieldLabel htmlFor="message">
                    {msg.contact_message()}
                  </FieldLabel>
                  <Textarea id="message" rows={5} required />
                </Field>
                <Button type="submit" size="lg">
                  <Mail />
                  {msg.contact_submit_btn()}
                </Button>
              </FieldGroup>
            </form>
          </Card>
        </Reveal>

        <Reveal delay={80}>
          <Card className="h-full gap-0 p-7">
            <p className="eyebrow">{msg.contact_hiring_eyebrow()}</p>
            <h2 className="mt-3 text-xl font-semibold tracking-tight">
              {msg.contact_recruiters()}
            </h2>
            <p className="mt-3 text-[15px] text-muted-foreground text-pretty">
              {msg.contact_recruiters_body()}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                variant="outline"
                size="lg"
                nativeButton={false}
                render={
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="me noopener"
                    aria-label="LinkedIn"
                  />
                }
              >
                <LinkedinIcon />
                {msg.contact_linkedin()}
              </Button>
              <Button
                variant="outline"
                size="lg"
                nativeButton={false}
                render={
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="me noopener"
                    aria-label="Github"
                  />
                }
              >
                <GithubIcon />
                {msg.contact_github()}
              </Button>
              <Button
                variant="outline"
                size="lg"
                nativeButton={false}
                render={
                  <a
                    href={X_URL}
                    target="_blank"
                    rel="me noopener"
                    aria-label="X"
                  />
                }
              >
                <XIcon />
                {msg.contact_x()}
              </Button>
            </div>
          </Card>
        </Reveal>
      </section>
    </>
  );
}

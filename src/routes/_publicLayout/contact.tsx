import * as msg from "#paraglide/messages";
import { createFileRoute } from "@tanstack/react-router";

import { GithubIcon } from "#/assets/icons/github-icon";
import { InstagramIcon } from "#/assets/icons/instagram-icon";
import { LinkedinIcon } from "#/assets/icons/linkedin-icon";
import { WhatsappIcon } from "#/assets/icons/whatsapp-icon";
import { XIcon } from "#/assets/icons/x-icon";
import { Reveal } from "#/components/motion/reveal";
import { PageHero } from "#/components/sections/page-hero";
import { Button } from "#/components/ui/button";
import { Card } from "#/components/ui/card";
import {
  GITHUB_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  LOCATION,
  PERSONAL_PHONE,
  WHATSAPP_URL,
  X_URL,
} from "#/constant";
import { ContactForm } from "#/features/contact/components/ContactForm";
import { pageMetadata } from "#/lib/build-metadata";
import { env } from "#/lib/env";
import { breadcrumbJsonLD, webPageJsonLD } from "#/lib/json-ld";

export const Route = createFileRoute("/_publicLayout/contact")({
  head: ({ match }) =>
    pageMetadata({
      title: { absolute: msg.contact_page_title() },
      description: msg.contact_page_description(),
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
            <p className="mt-2 mb-3 text-sm text-muted-foreground">
              {msg.contact_brief_note()}
            </p>
            <ContactForm />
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
            <div className="mt-5 space-y-2 text-sm">
              <p>
                <span className="text-muted-foreground">
                  {msg.contact_email()}:{" "}
                </span>
                <a
                  href={`mailto:${env.VITE_SUPPORT_MAIL}`}
                  className="font-medium underline-offset-4 hover:underline"
                >
                  {env.VITE_SUPPORT_MAIL}
                </a>
              </p>
              <p>
                <span className="text-muted-foreground">
                  {msg.contact_phone()}:{" "}
                </span>
                <a
                  href={`tel:${PERSONAL_PHONE}`}
                  className="font-medium underline-offset-4 hover:underline"
                >
                  {PERSONAL_PHONE}
                </a>
              </p>
              <p>
                <span className="text-muted-foreground">
                  {msg.contact_whatsapp()}:{" "}
                </span>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium underline-offset-4 hover:underline"
                >
                  {PERSONAL_PHONE}
                </a>
              </p>
              <p>
                <span className="text-muted-foreground">
                  {msg.contact_location()}:{" "}
                </span>
                <span className="font-medium">{LOCATION}</span>
              </p>
            </div>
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
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="WhatsApp"
                  />
                }
              >
                <WhatsappIcon />
                {msg.contact_whatsapp()}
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
              <Button
                variant="outline"
                size="lg"
                nativeButton={false}
                render={
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="me noopener"
                    aria-label="Instagram"
                  />
                }
              >
                <InstagramIcon />
                {msg.contact_instagram()}
              </Button>
            </div>
          </Card>
        </Reveal>
      </section>
    </>
  );
}

import * as msg from "#paraglide/messages";
import { createFileRoute } from "@tanstack/react-router";

import { TextAnimate } from "#/components/ui/text-animate";
import { pageMetadata } from "#/lib/build-metadata";
import { webPageJsonLD } from "#/lib/json-ld";

export const Route = createFileRoute("/_publicLayout/contact")({
  head: ({ match }) =>
    pageMetadata({
      title: msg.nav_contact(),
      alternates: { canonical: match.pathname },
      jsonLd: webPageJsonLD({
        pathname: match.pathname,
        name: msg.nav_contact(),
        description: msg.nav_contact_summary(),
      }),
    }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <TextAnimate
      as="h1"
      by="character"
      animation="blurInUp"
      startOnView={false}
      className="wrap py-40 text-4xl font-semibold tracking-tight"
    >
      {msg.nav_contact()}
    </TextAnimate>
  );
}

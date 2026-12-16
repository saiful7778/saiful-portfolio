import * as msg from "#paraglide/messages";
import { createFileRoute } from "@tanstack/react-router";

import { TextAnimate } from "#/components/ui/text-animate";
import { pageMetadata } from "#/lib/build-metadata";
import { personId, webPageJsonLD } from "#/lib/json-ld";

export const Route = createFileRoute("/_publicLayout/about")({
  head: ({ match }) =>
    pageMetadata({
      title: msg.nav_about(),
      alternates: { canonical: match.pathname },
      jsonLd: webPageJsonLD({
        pathname: match.pathname,
        name: msg.nav_about(),
        description: msg.nav_about_summary(),
        type: "ProfilePage",
        mainEntity: { "@id": personId },
      }),
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <TextAnimate
      as="h1"
      by="character"
      animation="blurInUp"
      startOnView={false}
      className="wrap py-40 text-4xl font-semibold tracking-tight"
    >
      {msg.nav_about()}
    </TextAnimate>
  );
}

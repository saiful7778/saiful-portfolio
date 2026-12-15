import * as msg from "#paraglide/messages";
import { createFileRoute } from "@tanstack/react-router";

import { TextAnimate } from "#/components/ui/text-animate";
import { pageMetadata } from "#/lib/build-metadata";

export const Route = createFileRoute("/_publicLayout/about")({
  head: () =>
    pageMetadata({
      title: msg.nav_about(),
      alternates: { canonical: "/about" },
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

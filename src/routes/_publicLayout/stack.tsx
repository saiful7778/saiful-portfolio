import * as msg from "#paraglide/messages";
import { createFileRoute } from "@tanstack/react-router";

import { TextAnimate } from "#/components/ui/text-animate";
import { pageMetadata } from "#/lib/build-metadata";

export const Route = createFileRoute("/_publicLayout/stack")({
  head: () =>
    pageMetadata({
      title: msg.nav_stack(),
      alternates: { canonical: "/stack" },
    }),
  component: StackPage,
});

function StackPage() {
  return (
    <TextAnimate
      as="h1"
      by="character"
      animation="blurInUp"
      startOnView={false}
      className="wrap py-40 text-4xl font-semibold tracking-tight"
    >
      {msg.nav_stack()}
    </TextAnimate>
  );
}

import * as msg from "#paraglide/messages";
import { createFileRoute } from "@tanstack/react-router";

import { TextAnimate } from "#/components/ui/text-animate";
import { pageMetadata } from "#/lib/build-metadata";
import { webPageJsonLD } from "#/lib/json-ld";

export const Route = createFileRoute("/_publicLayout/work/")({
  head: ({ match }) =>
    pageMetadata({
      title: msg.nav_work(),
      alternates: { canonical: match.pathname },
      jsonLd: webPageJsonLD({
        pathname: match.pathname,
        name: msg.nav_work(),
        description: msg.nav_work_summary(),
      }),
    }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <TextAnimate
      as="h1"
      by="character"
      animation="blurInUp"
      startOnView={false}
      className="wrap py-40 text-4xl font-semibold tracking-tight"
    >
      {msg.nav_work()}
    </TextAnimate>
  );
}

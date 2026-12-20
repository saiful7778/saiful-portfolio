import { deLocalizeUrl, localizeUrl } from "#paraglide/runtime";
import { createRouter, ErrorComponent } from "@tanstack/react-router";

import { createQueryClient } from "./lib/tanstack-query/query-client.orpc";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: ({ error }) => <ErrorComponent error={error} />,
    rewrite: {
      input: ({ url }) => deLocalizeUrl(url),
      output: ({ url }) => localizeUrl(url),
    },
    context: {
      queryClient: createQueryClient(),
    },
  });
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}

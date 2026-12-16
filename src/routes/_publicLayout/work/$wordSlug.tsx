import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_publicLayout/work/$wordSlug")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/_publicLayout/work/$wordSlug"!</div>;
}

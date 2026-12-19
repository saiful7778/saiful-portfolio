import { createFileRoute, Navigate } from "@tanstack/react-router";

import { pageMetadata } from "#/lib/build-metadata";

export const Route = createFileRoute(
  "/dashboard/_dashboardLayout/settings/_settingsLayout/"
)({
  head: ({ match }) =>
    pageMetadata({
      title: "Settings",
      alternates: { canonical: match.pathname },
    }),
  component: RouteComponent,
});

function RouteComponent() {
  return <Navigate to="/dashboard/settings/profile" />;
}

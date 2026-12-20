import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { DashboardShell } from "#/components/dashboard-shell";
import {
  DashboardShellDescription,
  DashboardShellHeader,
  DashboardShellTitle,
} from "#/components/dashboard-shell/DashboardShellHeader";
import { Button } from "#/components/ui/button";
import { requirePermissions } from "#/features/auth/auth.functions";
import { SubmissionDetails } from "#/features/contact/components/SubmissionDetails";
import { SubmissionStatusBadge } from "#/features/contact/components/SubmissionStatusBadge";
import { SubmissionStatusControl } from "#/features/contact/components/SubmissionStatusControl";
import { pageMetadata } from "#/lib/build-metadata";
import { orpcTQClient } from "#/oRPC/orpc";

export const Route = createFileRoute(
  "/dashboard/_dashboardLayout/contacts/$submissionId"
)({
  beforeLoad: ({ context }) => {
    requirePermissions(
      context.permissions,
      [
        { level: "system", resource: "contact_submission", action: "manage" },
        { level: "system", resource: "contact_submission", action: "read" },
      ],
      context.user.id
    );
  },
  loader: ({ context: { queryClient }, params: { submissionId } }) =>
    queryClient.query(
      orpcTQClient.contactSubmission.details.queryOptions({
        input: { submissionId },
      })
    ),
  head: ({ match }) =>
    pageMetadata({
      title: "Contact Submission",
      alternates: { canonical: match.pathname },
    }),
  component: RouteComponent,
});

function RouteComponent() {
  const { data } = Route.useLoaderData();
  const { submission } = data;

  return (
    <DashboardShell
      header={
        <DashboardShellHeader>
          {/*
            Title is the subject, with the back control above it: an agent
            arriving from the list needs to know where they are and get back
            without hunting the sidebar.
          */}
          <Button
            variant="ghost"
            size="sm"
            className="-ml-2 w-fit text-muted-foreground"
            nativeButton={false}
            render={<Link to="/dashboard/contacts" />}
          >
            <ArrowLeft className="size-4" aria-hidden />
            All submissions
          </Button>
          <DashboardShellTitle className="text-xl md:text-2xl">
            {submission.subject}
          </DashboardShellTitle>
          <DashboardShellDescription className="flex flex-wrap items-center gap-2">
            <span>from {submission.submitter.name}</span>
            <span aria-hidden>·</span>
            <SubmissionStatusBadge status={submission.status} />
          </DashboardShellDescription>
        </DashboardShellHeader>
      }
    >
      <SubmissionDetails
        data={data}
        statusControl={
          <SubmissionStatusControl
            submissionId={submission.id}
            status={submission.status}
          />
        }
      />
    </DashboardShell>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import z from "zod";

import { DashboardShell } from "#/components/dashboard-shell";
import {
  DashboardShellDescription,
  DashboardShellHeader,
  DashboardShellTitle,
} from "#/components/dashboard-shell/DashboardShellHeader";
import {
  DashboardShellDescriptionSkeleton,
  DashboardShellTitleSkeleton,
} from "#/components/dashboard-shell/DashboardShellHeaderSkeleton";
import { DashboardShellSkeleton } from "#/components/dashboard-shell/DashboardShellSkeleton";
import { DataTableSkeleton } from "#/components/data-table/data-table-skeleton";
import { DataTableToolbarSkeleton } from "#/components/data-table/data-table-toolbar-skeleton";
import { ContactSubmissionStatusEnumSchema } from "#/db/schemas/enums/zod-db-enums";
import { requirePermissions } from "#/features/auth/auth.functions";
import { SubmissionManagementTable } from "#/features/contact/components/SubmissionManagementTable";
import { pageMetadata } from "#/lib/build-metadata";
import { querySearchSchema } from "#/lib/zod-schemas/querySearchSchema";
import { orpcTQClient } from "#/oRPC/orpc";

const searchFields = ["subject"];

const contactsSearchSchema = querySearchSchema.extend({
  status: z
    .union([
      ContactSubmissionStatusEnumSchema,
      z.array(ContactSubmissionStatusEnumSchema),
    ])
    .optional(),
  isBot: z.union([z.boolean(), z.array(z.boolean())]).optional(),
});

export const Route = createFileRoute("/dashboard/_dashboardLayout/contacts/")({
  beforeLoad: ({ context }) => {
    requirePermissions(
      context.permissions,
      [
        { level: "system", resource: "contact_submission", action: "manage" },
        { level: "system", resource: "contact_submission", action: "list" },
      ],
      context.user.id
    );
  },
  validateSearch: contactsSearchSchema,
  loaderDeps: ({ search }) => search,
  loader: async ({ context: { queryClient }, deps }) => {
    await queryClient.query(
      orpcTQClient.contactSubmission.list.queryOptions({
        input: {
          page: deps.page,
          limit: deps.limit,
          search: deps.search,
          searchFields,
          order: deps.order,
          orderField: deps.orderField,
          filter: {
            status: deps.status,
            isBot: deps.isBot,
          },
        },
      })
    );
  },
  head: ({ match }) =>
    pageMetadata({
      title: "Contact Submissions",
      alternates: { canonical: match.pathname },
    }),
  pendingComponent: LoadingComponent,
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <DashboardShell
      header={
        <DashboardShellHeader>
          <DashboardShellTitle>Contact Submissions</DashboardShellTitle>
          <DashboardShellDescription>
            Messages sent through the public contact form.
          </DashboardShellDescription>
        </DashboardShellHeader>
      }
    >
      <SubmissionManagementTable searchFields={searchFields} />
    </DashboardShell>
  );
}

function LoadingComponent() {
  return (
    <DashboardShellSkeleton
      header={
        <DashboardShellHeader>
          <DashboardShellTitleSkeleton />
          <DashboardShellDescriptionSkeleton />
        </DashboardShellHeader>
      }
    >
      <DataTableSkeleton>
        <DataTableToolbarSkeleton />
      </DataTableSkeleton>
    </DashboardShellSkeleton>
  );
}

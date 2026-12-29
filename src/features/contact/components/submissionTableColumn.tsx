import { Link } from "@tanstack/react-router";

import { DataTableColumnHeader } from "#/components/data-table/data-table-column-header";
import { RelativeTimeCell } from "#/components/FormatDateCell";
import { Badge } from "#/components/ui/badge";
import type { ColumnType } from "#/types/data-table";

import type { ListSubmissionContractType } from "../api/contactSubmission.contract";
import {
  SUBMISSION_STATUS_OPTIONS,
  SubmissionStatusBadge,
} from "./SubmissionStatusBadge";

type SubmissionRowType =
  ListSubmissionContractType["output"]["data"]["data"][number];

export const submissionTableColumn: ColumnType<SubmissionRowType> = [
  {
    id: "subject",
    accessorKey: "subject",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} label="Subject" />
    ),
    cell: ({ row, getValue }) => (
      <div className="flex min-w-0 flex-col gap-1">
        <Link
          to="/dashboard/contacts/$submissionId"
          params={{ submissionId: row.original.id }}
          className="link truncate font-medium"
        >
          {getValue<SubmissionRowType["subject"]>()}
        </Link>
        <span className="truncate text-xs text-muted-foreground">
          {row.original.submitter.name}
        </span>
      </div>
    ),
    meta: { label: "Subject" },
    enableHiding: false,
  },
  {
    id: "email",
    accessorFn: (row) => row.submitter.email,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} label="Email" />
    ),
    cell: ({ getValue }) => (
      <span className="text-sm break-all">
        {getValue<SubmissionRowType["submitter"]["email"]>()}
      </span>
    ),
    meta: { label: "Email" },
    enableSorting: false,
    enableColumnFilter: false,
  },
  {
    id: "status",
    accessorKey: "status",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} label="Status" />
    ),
    cell: ({ getValue }) => (
      <SubmissionStatusBadge status={getValue<SubmissionRowType["status"]>()} />
    ),
    meta: {
      label: "Status",
      variant: "multiSelect",
      options: SUBMISSION_STATUS_OPTIONS,
    },
    enableColumnFilter: true,
    enableSorting: false,
  },
  {
    id: "isBot",
    accessorKey: "isBot",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} label="Flag" />
    ),
    cell: ({ getValue }) =>
      getValue<boolean>() ? (
        <Badge variant="destructive">Suspect</Badge>
      ) : (
        <span className="sr-only">Not flagged</span>
      ),
    meta: {
      label: "Flag",
      variant: "select",
      options: [
        { label: "Flagged", value: "true" },
        { label: "Not flagged", value: "false" },
      ],
    },
    enableColumnFilter: true,
    enableSorting: false,
  },
  {
    id: "createdAt",
    accessorKey: "createdAt",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} label="Received" />
    ),
    cell: ({ getValue }) => {
      return (
        <RelativeTimeCell
          value={getValue<SubmissionRowType["createdAt"]>()}
          className="text-sm whitespace-nowrap text-muted-foreground"
        />
      );
    },
    meta: { label: "Received" },
  },
];

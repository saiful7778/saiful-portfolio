import { DataTable } from "#/components/data-table/data-table";
import { DataTableToolbar } from "#/components/data-table/data-table-toolbar";
import { useDataTable } from "#/hooks/use-data-table";
import type { FiltersType } from "#/types/data-table";

import type { ListSubmissionContractType } from "../api/contactSubmission.contract";
import { submissionTableColumn } from "./submissionTableColumn";

interface SubmissionTableProps {
  data: ListSubmissionContractType["output"]["data"];
  filters: FiltersType;
  setFilters: (filters: Omit<FiltersType, "search">) => void;
  /** A background refetch with data already on screen. */
  isRefreshing?: boolean;
}

export function SubmissionTable({
  data,
  filters,
  setFilters,
  isRefreshing = false,
}: SubmissionTableProps) {
  "use no memo";

  const table = useDataTable({
    data: data.data,
    columns: submissionTableColumn,
    pageCount: data.meta.pageCount,
    filters,
    setFilters,
    meta: {
      queryKeys: {
        searchText: filters.search ?? undefined,
      },
    },
  });

  return (
    <DataTable
      table={table}
      // Dimming the body during a refetch keeps the current rows readable while
      // signalling that they may be stale; a skeleton would throw away context
      // and reset scroll.
      className={isRefreshing ? "opacity-60 transition-opacity" : undefined}
    >
      <DataTableToolbar table={table} />
    </DataTable>
  );
}

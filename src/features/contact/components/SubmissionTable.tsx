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
}

export function SubmissionTable({
  data,
  filters,
  setFilters,
}: SubmissionTableProps) {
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
    <DataTable table={table}>
      <DataTableToolbar table={table} />
    </DataTable>
  );
}

import { useQuery } from "@tanstack/react-query";

import { DataTableGlobalSearch } from "#/components/data-table/data-table-global-search";
import { DataTableSkeleton } from "#/components/data-table/data-table-skeleton";
import { DataTableToolbarSkeleton } from "#/components/data-table/data-table-toolbar-skeleton";
import { QueryStateBoundary } from "#/components/tanstack-query/query-state-boundary";
import type { ContactSubmissionStatusEnumType } from "#/db/schemas/enums/zod-db-enums";
import { useDebouncedCallback } from "#/hooks/use-debounced-callback";
import { useSearchFilter } from "#/hooks/use-search-filter";
import { orpcTQClient } from "#/oRPC/orpc";
import type { FiltersType } from "#/types/data-table";
import { toBaseSearchFilters } from "#/utils/toBaseSearchFilters";

import { SubmissionTable } from "./SubmissionTable";

export function SubmissionManagementTable({
  searchFields,
}: {
  searchFields: Array<string>;
}) {
  const { filters, setFilters, setSearchFilter } = useSearchFilter(
    "/dashboard/_dashboardLayout/contacts/"
  );

  const { data, isLoading, isError, error, refetch } = useQuery(
    orpcTQClient.contactSubmission.list.queryOptions({
      input: {
        page: filters.page,
        limit: filters.limit,
        search: filters.search,
        searchFields,
        order: filters.order,
        orderField: filters.orderField,
        filter: {
          status: filters.status,
          isBot: filters.isBot,
        },
      },
    })
  );

  const globalSearch = useDebouncedCallback(
    (searchValue: string | undefined) => setSearchFilter(searchValue),
    500
  );

  return (
    <div className="space-y-3">
      <DataTableGlobalSearch
        searchValue={filters.search}
        setSearchValue={globalSearch}
        refresh={refetch}
      />
      <QueryStateBoundary
        isLoading={isLoading}
        isError={isError}
        error={error}
        data={data?.data}
        isEmpty={() => false}
        loadingFallback={
          <DataTableSkeleton>
            <DataTableToolbarSkeleton />
          </DataTableSkeleton>
        }
      >
        {(submissions) => (
          <SubmissionTable
            data={submissions}
            filters={{
              page: filters.page,
              limit: filters.limit,
              search: filters.search,
              order: filters.order,
              orderField: filters.orderField,
            }}
            setFilters={(updatedFilters) => {
              const status = updatedFilters.filter?.status as
                null | undefined | Array<ContactSubmissionStatusEnumType>;
              const isBot = updatedFilters.filter?.isBot as
                null | undefined | Array<"true" | "false">;

              setFilters({
                ...toBaseSearchFilters(updatedFilters),
                status: status ?? undefined,
                isBot: isBot?.length ? isBot[0] === "true" : undefined,
              });
            }}
          />
        )}
      </QueryStateBoundary>
    </div>
  );
}

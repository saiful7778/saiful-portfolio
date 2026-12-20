import { useQuery } from "@tanstack/react-query";

import { DataTableGlobalSearch } from "#/components/data-table/data-table-global-search";
import { DataTableSkeleton } from "#/components/data-table/data-table-skeleton";
import { DataTableToolbarSkeleton } from "#/components/data-table/data-table-toolbar-skeleton";
import { QueryStateBoundary } from "#/components/tanstack-query/query-state-boundary";
import { useDebouncedCallback } from "#/hooks/use-debounced-callback";
import { useSearchFilter } from "#/hooks/use-search-filter";
import { orpcTQClient } from "#/oRPC/orpc";

import { SubmissionTable } from "./SubmissionTable";

export function SubmissionManagementTable({
  searchFields,
}: {
  searchFields: Array<string>;
}) {
  "use no memo";

  const { filters, setFilters, setSearchFilter } = useSearchFilter(
    "/dashboard/_dashboardLayout/contacts/"
  );

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery(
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
            isRefreshing={isFetching && !isLoading}
            filters={{
              page: filters.page,
              limit: filters.limit,
              search: filters.search,
              order: filters.order,
              orderField: filters.orderField,
            }}
            setFilters={(updatedFilters) => {
              setFilters({
                page: updatedFilters.page,
                limit: updatedFilters.limit,
                order: updatedFilters.order ?? undefined,
                orderField: updatedFilters.orderField ?? undefined,
              });
            }}
          />
        )}
      </QueryStateBoundary>
    </div>
  );
}

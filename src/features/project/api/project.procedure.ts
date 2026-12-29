import { implement, ORPCError } from "@orpc/server";

import { getApiMessages } from "#/constant/apiMessage";
import { buildPaginationMeta } from "#/db/utils";
import { CASE_STUDIES } from "#/features/case-study/constant";
import { errorMiddleware } from "#/oRPC/middleware/error.middleware";
import type { ORPCContext } from "#/types/orpc.types";
import { apiResponse } from "#/utils/apiResponse";

import { PROJECT_EXPERIENCES, PROJECTS } from "../constant";
import type { ProjectItemType } from "../project.schema";
import { projectContract } from "./project.contract";

export const projectImpl = implement(projectContract)
  .$context<ORPCContext>()
  .use(errorMiddleware);

const SEARCH_FIELDS = ["title", "summary", "kindLabel", "status"] as const;
const MAX_LIMIT = 100;

export const listProjectProcedure = projectImpl.list.handler(({ input }) => {
  const search = input.search?.toLowerCase();
  const searchFields =
    input.searchFields && input.searchFields.length > 0
      ? input.searchFields.filter(
          (field): field is (typeof SEARCH_FIELDS)[number] =>
            SEARCH_FIELDS.includes(field as (typeof SEARCH_FIELDS)[number])
        )
      : SEARCH_FIELDS;
  const filter = input.filter as
    | {
        kind?: Array<string>;
        featured?: boolean;
      }
    | null
    | undefined;

  let items = PROJECTS.map((item) => ({
    slug: item.slug,
    lottieIconData: item.lottieIconData,
    kind: item.kind,
    kindLabel: item.kindLabel,
    title: item.title,
    summary: item.summary,
    status: item.status,
    period: item.period,
    featured: item.featured,
    stack: item.stack,
  })).filter((item) => {
    if (filter?.kind?.length && !filter.kind.includes(item.kind)) {
      return false;
    }

    if (filter?.featured !== undefined && item.featured !== filter.featured) {
      return false;
    }

    if (!search) return true;

    return searchFields.some((field) =>
      item[field].toLowerCase().includes(search)
    );
  });

  if (input.orderField && input.order) {
    const orderField = input.orderField as keyof ProjectItemType;
    const direction = input.order === "asc" ? 1 : -1;

    items = [...items].sort(
      (left, right) =>
        direction *
        String(left[orderField]).localeCompare(
          String(right[orderField]),
          undefined,
          {
            numeric: true,
            sensitivity: "base",
          }
        )
    );
  }

  const page = Math.max(1, Math.floor(Number(input.page)) || 1);
  const limit = Math.min(
    MAX_LIMIT,
    Math.max(1, Math.floor(Number(input.limit)) || 1)
  );
  const offset = (page - 1) * limit;
  const data = items.slice(offset, offset + limit);

  return apiResponse(getApiMessages().PROJECT.LIST, {
    meta: buildPaginationMeta(PROJECTS.length, items.length, page, limit),
    data,
  });
});

export const listProjectExperiencesProcedure = projectImpl.experiences.handler(
  () => apiResponse(getApiMessages().PROJECT.EXPERIENCES, PROJECT_EXPERIENCES())
);

export const projectDetailsProcedure = projectImpl.details.handler(
  ({ input }) => {
    const item = PROJECTS.find((project) => project.slug === input.slug);

    if (!item) {
      throw new ORPCError("NOT_FOUND", {
        status: 404,
        message: getApiMessages().PROJECT.NOT_FOUND,
      });
    }

    const index = PROJECTS.findIndex((project) => project.slug === item.slug);
    const prev =
      PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length] ?? item;
    const next = PROJECTS[(index + 1) % PROJECTS.length] ?? item;
    const relatedCases = CASE_STUDIES.filter((caseStudy) =>
      (item.relatedCaseStudies ?? []).includes(caseStudy.slug)
    ).map((caseStudy) => ({
      slug: caseStudy.slug,
      title: caseStudy.title,
      summary: caseStudy.summary,
      category: caseStudy.category,
    }));

    return apiResponse(getApiMessages().PROJECT.DETAILS, {
      ...item,
      prev: { slug: prev.slug, title: prev.title },
      next: { slug: next.slug, title: next.title },
      relatedCases,
    });
  }
);

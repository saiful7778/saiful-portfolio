import { implement, ORPCError } from "@orpc/server";

import { getApiMessages } from "#/constant/apiMessage";
import { buildPaginationMeta } from "#/db/utils";
import { errorMiddleware } from "#/oRPC/middleware/error.middleware";
import type { ORPCContext } from "#/types/orpc.types";
import { apiResponse } from "#/utils/apiResponse";

import type { CaseStudyItemType } from "../caseStudy.schema";
import { CASE_STUDIES, CASE_STUDY_CATEGORIES } from "../constant";
import { caseStudyContract } from "./caseStudy.contract";

export const caseStudyImpl = implement(caseStudyContract)
  .$context<ORPCContext>()
  .use(errorMiddleware);

const SEARCH_FIELDS = [
  "title",
  "summary",
  "category",
  "caseStudyType",
] as const;
const MAX_LIMIT = 100;

export const listCaseStudyProcedure = caseStudyImpl.list.handler(
  ({ input }) => {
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
          categoryId?: Array<string>;
          caseStudyType?: Array<string>;
          featured?: boolean;
        }
      | null
      | undefined;

    let items = CASE_STUDIES.map((item) => ({
      slug: item.slug,
      lottieIconData: item.lottieIconData,
      title: item.title,
      summary: item.summary,
      category: item.category,
      categoryId: item.categoryId,
      caseStudyType: item.caseStudyType,
      featured: item.featured,
      technologies: item.technologies,
      relatedProjects: item.relatedProjects,
      tldr: item.tldr,
    })).filter((item) => {
      if (
        filter?.categoryId?.length &&
        !filter.categoryId.includes(item.categoryId)
      ) {
        return false;
      }

      if (
        filter?.caseStudyType?.length &&
        !filter.caseStudyType.includes(item.caseStudyType)
      ) {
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
      const orderField = input.orderField as keyof CaseStudyItemType;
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

    return apiResponse(getApiMessages().CASE_STUDY.LIST, {
      meta: buildPaginationMeta(CASE_STUDIES.length, items.length, page, limit),
      data,
    });
  }
);

export const listCaseStudyCategoriesProcedure =
  caseStudyImpl.categories.handler(() =>
    apiResponse(
      getApiMessages().CASE_STUDY.CATEGORY_LIST,
      CASE_STUDY_CATEGORIES
    )
  );

export const caseStudyDetailsProcedure = caseStudyImpl.details.handler(
  ({ input }) => {
    const item = CASE_STUDIES.find(
      (caseStudy) => caseStudy.slug === input.slug
    );

    if (!item) {
      throw new ORPCError("NOT_FOUND", {
        status: 404,
        message: getApiMessages().CASE_STUDY.NOT_FOUND,
      });
    }

    const index = CASE_STUDIES.findIndex(
      (caseStudy) => caseStudy.slug === item.slug
    );
    const prev =
      CASE_STUDIES[(index - 1 + CASE_STUDIES.length) % CASE_STUDIES.length] ??
      item;
    const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length] ?? item;
    const relatedCases = CASE_STUDIES.filter((caseStudy) =>
      (item.relatedCaseStudies ?? []).includes(caseStudy.slug)
    );

    return apiResponse(getApiMessages().CASE_STUDY.DETAILS, {
      ...item,
      prev: { slug: prev.slug, title: prev.title },
      next: { slug: next.slug, title: next.title },
      relatedCases: relatedCases.map((relatedCase) => ({
        slug: relatedCase.slug,
        title: relatedCase.title,
      })),
    });
  }
);

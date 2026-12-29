import z from "zod";

import { apiOutputSchema } from "#/lib/zod-schemas/apiOutputSchema";
import { paginateInputSchema } from "#/lib/zod-schemas/paginateInputSchema";
import { paginateOutputSchema } from "#/lib/zod-schemas/paginateOutputSchema";
import { baseContract } from "#/oRPC/orpc.contract-base";
import type { InferContractRouterType } from "#/types/orpc.types";

import {
  caseStudyDetailsSchema,
  caseStudyItemSchema,
} from "../caseStudy.schema";

const tags = ["Case Study"] as const;

const listCaseStudyContract = baseContract
  .route({
    method: "GET",
    path: "/case-studies/list",
    description: "List public case studies",
    tags,
  })
  .input(
    paginateInputSchema<typeof caseStudyItemSchema>({
      searchFields: ["title", "summary", "category", "caseStudyType"],
      orderFields: ["slug", "title", "category", "categoryId", "caseStudyType"],
      filter: z.object({
        categoryId: z.array(z.string()).optional(),
        caseStudyType: z.array(z.string()).optional(),
        featured: z.boolean().optional(),
      }),
    })
  )
  .output(apiOutputSchema(paginateOutputSchema(caseStudyItemSchema)));
export type ListCaseStudyContractType = InferContractRouterType<
  typeof listCaseStudyContract
>;

const listCaseStudyCategoriesContract = baseContract
  .route({
    method: "GET",
    path: "/case-studies/categories",
    description: "List public case study categories",
    tags,
  })
  .output(
    apiOutputSchema(
      z.array(
        z.object({
          value: z.string(),
          label: z.string(),
        })
      )
    )
  );
export type ListCaseStudyCategoriesContractType = InferContractRouterType<
  typeof listCaseStudyCategoriesContract
>;

const caseStudyDetailsContract = baseContract
  .route({
    method: "GET",
    path: "/case-studies/details",
    description: "Get a public case study by slug",
    tags,
  })
  .input(z.object({ slug: z.string().trim().min(1) }))
  .output(
    apiOutputSchema(
      caseStudyDetailsSchema.extend({
        prev: z.object({
          slug: z.string(),
          title: z.string(),
        }),
        next: z.object({
          slug: z.string(),
          title: z.string(),
        }),
        relatedCases: z.array(
          z.object({
            slug: z.string(),
            title: z.string(),
          })
        ),
      })
    )
  );
export type CaseStudyDetailsContractType = InferContractRouterType<
  typeof caseStudyDetailsContract
>;

export const caseStudyContract = {
  list: listCaseStudyContract,
  categories: listCaseStudyCategoriesContract,
  details: caseStudyDetailsContract,
};

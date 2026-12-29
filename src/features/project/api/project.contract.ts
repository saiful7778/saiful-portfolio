import z from "zod";

import { apiOutputSchema } from "#/lib/zod-schemas/apiOutputSchema";
import { paginateInputSchema } from "#/lib/zod-schemas/paginateInputSchema";
import { paginateOutputSchema } from "#/lib/zod-schemas/paginateOutputSchema";
import { baseContract } from "#/oRPC/orpc.contract-base";
import type { InferContractRouterType } from "#/types/orpc.types";

import { projectDetailsSchema, projectItemSchema } from "../project.schema";

const tags = ["Project"] as const;

const listProjectContract = baseContract
  .route({
    method: "GET",
    path: "/projects/list",
    description: "List public projects",
    tags,
  })
  .input(
    paginateInputSchema<typeof projectItemSchema>({
      searchFields: ["title", "summary", "kindLabel", "status"],
      orderFields: ["slug", "title", "kind", "kindLabel", "status"],
      filter: z.object({
        kind: z.array(z.string()).optional(),
        featured: z.boolean().optional(),
      }),
    })
  )
  .output(apiOutputSchema(paginateOutputSchema(projectItemSchema)));
export type ListProjectContractType = InferContractRouterType<
  typeof listProjectContract
>;

const listProjectExperiencesContract = baseContract
  .route({
    method: "GET",
    path: "/projects/experiences",
    description: "List project experiences",
    tags,
  })
  .output(
    apiOutputSchema(
      z.array(
        z.object({
          title: z.string(),
          body: z.string(),
        })
      )
    )
  );
export type ListProjectExperiencesContractType = InferContractRouterType<
  typeof listProjectExperiencesContract
>;

const projectDetailsContract = baseContract
  .route({
    method: "GET",
    path: "/projects/details",
    description: "Get a public project by slug",
    tags,
  })
  .input(z.object({ slug: z.string().trim().min(1) }))
  .output(
    apiOutputSchema(
      projectDetailsSchema.extend({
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
            summary: z.string(),
            category: z.string(),
          })
        ),
      })
    )
  );
export type ProjectDetailsContractType = InferContractRouterType<
  typeof projectDetailsContract
>;

export const projectContract = {
  list: listProjectContract,
  experiences: listProjectExperiencesContract,
  details: projectDetailsContract,
};

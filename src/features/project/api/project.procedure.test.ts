import { createRouterClient } from "@orpc/server";
import { describe, expect, it } from "vitest";

import { PROJECT_EXPERIENCES, PROJECTS } from "../constant";
import { projectRouter } from "./project.router";

const client = createRouterClient(projectRouter, {
  context: {} as never,
});

describe("project API", () => {
  it("lists all projects as summaries", async () => {
    const response = await client.list({});

    expect(response.success).toBe(true);
    expect(response.data.data).toHaveLength(PROJECTS.length);
    expect(response.data.data[0]).toMatchObject({
      slug: PROJECTS[0]?.slug,
      title: PROJECTS[0]?.title,
      summary: PROJECTS[0]?.summary,
      lottieIconData: PROJECTS[0]?.lottieIconData,
    });
    expect(response.data.data[0]).not.toHaveProperty("implementation");
    expect(response.data.meta).toMatchObject({
      currentPage: 1,
      isFirstPage: true,
      isLastPage: true,
      nextPage: null,
      pageCount: 1,
      previousPage: null,
      queryCount: PROJECTS.length,
      totalCount: PROJECTS.length,
    });
  });

  it("paginates and orders projects", async () => {
    const response = await client.list({
      page: 1,
      limit: 1,
      orderField: "title",
      order: "asc",
    });

    expect(response.data.data).toHaveLength(1);
    expect(response.data.meta).toMatchObject({
      currentPage: 1,
      pageCount: PROJECTS.length,
      queryCount: PROJECTS.length,
      totalCount: PROJECTS.length,
    });
  });

  it("filters and searches projects", async () => {
    const response = await client.list({
      search: "dashboard",
      filter: { kind: ["client"] },
    });

    expect(response.data.meta.queryCount).toBe(response.data.data.length);
    expect(response.data.data.length).toBeGreaterThan(0);
    for (const item of response.data.data) {
      expect(item.kind).toBe("client");
    }
  });

  it("filters projects by featured", async () => {
    const response = await client.list({
      filter: { featured: true },
    });

    expect(response.data.data.length).toBeGreaterThan(0);
    for (const item of response.data.data) {
      expect(item.featured).toBe(true);
    }
  });

  it("lists project experiences", async () => {
    const response = await client.experiences();

    expect(response.success).toBe(true);
    expect(response.data).toHaveLength(PROJECT_EXPERIENCES().length);
  });

  it("returns full details with navigation by slug", async () => {
    const expected = PROJECTS[0]!;
    const last = PROJECTS[PROJECTS.length - 1]!;
    const second = PROJECTS[1]!;

    const response = await client.details({ slug: expected.slug });

    expect(response.success).toBe(true);
    expect(response.data).toMatchObject(expected);
    expect(response.data.prev).toEqual({ slug: last.slug, title: last.title });
    expect(response.data.next).toEqual({
      slug: second.slug,
      title: second.title,
    });
    expect(response.data.relatedCases.length).toBeGreaterThan(0);
    for (const relatedCase of response.data.relatedCases) {
      expect(expected.relatedCaseStudies).toContain(relatedCase.slug);
    }
  });

  it("returns NOT_FOUND for an unknown slug", async () => {
    await expect(
      client.details({ slug: "does-not-exist" })
    ).rejects.toMatchObject({
      code: "NOT_FOUND",
      status: 404,
    });
  });
});

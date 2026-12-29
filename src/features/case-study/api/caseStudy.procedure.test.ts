import { createRouterClient } from "@orpc/server";
import { describe, expect, it } from "vitest";

import { CASE_STUDIES } from "../constant";
import { caseStudyRouter } from "./caseStudy.router";

const client = createRouterClient(caseStudyRouter, {
  context: {} as never,
});

describe("caseStudy API", () => {
  it("lists all case studies as summaries", async () => {
    const response = await client.list({});

    expect(response.success).toBe(true);
    expect(response.data.data).toHaveLength(CASE_STUDIES.length);
    expect(response.data.data[0]).toMatchObject({
      slug: CASE_STUDIES[0]?.slug,
      title: CASE_STUDIES[0]?.title,
      summary: CASE_STUDIES[0]?.summary,
      lottieIconData: CASE_STUDIES[0]?.lottieIconData,
    });
    expect(response.data.data[0]).not.toHaveProperty("implementation");
    expect(response.data.meta).toMatchObject({
      currentPage: 1,
      isFirstPage: true,
      isLastPage: true,
      nextPage: null,
      pageCount: 1,
      previousPage: null,
      queryCount: CASE_STUDIES.length,
      totalCount: CASE_STUDIES.length,
    });
  });

  it("paginates and orders case studies", async () => {
    const response = await client.list({
      page: 2,
      limit: 2,
      orderField: "title",
      order: "asc",
    });

    expect(response.data.data).toHaveLength(2);
    expect(response.data.meta).toMatchObject({
      currentPage: 2,
      isFirstPage: false,
      isLastPage: false,
      nextPage: 3,
      pageCount: Math.ceil(CASE_STUDIES.length / 2),
      previousPage: 1,
      queryCount: CASE_STUDIES.length,
      totalCount: CASE_STUDIES.length,
    });
  });

  it("filters and searches case studies", async () => {
    const response = await client.list({
      search: "redis",
      filter: {
        categoryId: ["real-time-systems", "event-driven-architecture"],
      },
    });

    expect(response.data.meta.queryCount).toBe(response.data.data.length);
    expect(response.data.data.length).toBeGreaterThan(0);
    for (const item of response.data.data) {
      expect(["real-time-systems", "event-driven-architecture"]).toContain(
        item.categoryId
      );
    }
  });

  it("filters case studies by featured", async () => {
    const response = await client.list({
      filter: { featured: true },
    });

    expect(response.data.data.length).toBeGreaterThan(0);
    for (const item of response.data.data) {
      expect(item.featured).toBe(true);
    }
  });

  it("returns full details with navigation and related cases by slug", async () => {
    const expected = CASE_STUDIES[0]!;
    const last = CASE_STUDIES[CASE_STUDIES.length - 1]!;
    const second = CASE_STUDIES[1]!;
    const related = CASE_STUDIES.filter((caseStudy) =>
      (expected.relatedCaseStudies ?? []).includes(caseStudy.slug)
    );

    const response = await client.details({ slug: expected.slug });

    expect(response.success).toBe(true);
    expect(response.data).toMatchObject(expected);
    expect(response.data.prev).toEqual({
      slug: last.slug,
      title: last.title,
    });
    expect(response.data.next).toEqual({
      slug: second.slug,
      title: second.title,
    });
    expect(response.data.relatedCases).toEqual(
      related.map((caseStudy) => ({
        slug: caseStudy.slug,
        title: caseStudy.title,
      }))
    );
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

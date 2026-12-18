import { createFileRoute } from "@tanstack/react-router";

import { PROJECTS } from "#/constant/contents/projects";
import { SERVICE_DETAILS } from "#/constant/contents/service-details";
import { makeSitemap } from "#/lib/sitemap";
import type { SitemapUrlType } from "#/lib/sitemap";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const SITE_PAGES: Array<SitemapUrlType> = [
          {
            path: "/",
            changeFrequency: "monthly",
            priority: 1.0,
          },
          {
            path: "/works",
            changeFrequency: "monthly",
            priority: 0.9,
          },
          {
            path: "/services",
            changeFrequency: "monthly",
            priority: 0.9,
          },
          {
            path: "/about",
            changeFrequency: "monthly",
            priority: 0.8,
          },
          {
            path: "/stack",
            changeFrequency: "monthly",
            priority: 0.8,
          },
          {
            path: "/contact",
            changeFrequency: "monthly",
            priority: 0.7,
          },
          ...PROJECTS.map((p) => ({
            path: `/works/${p.slug}`,
            priority: p.featured ? 0.8 : 0.6,
          })),
          ...SERVICE_DETAILS().map((service) => ({
            path: `/services/${service.slug}`,
            changeFrequency: "monthly" as const,
            priority: 0.8,
          })),
        ];

        return new Response(makeSitemap(SITE_PAGES), {
          status: 200,
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "X-Content-Type-Options": "nosniff",
            "Cache-Control":
              "public, max-age=3600, stale-while-revalidate=3600",
          },
        });
      },
    },
  },
});

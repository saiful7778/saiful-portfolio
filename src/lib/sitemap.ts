import { locales, localizeUrl } from "#paraglide/runtime.js";

type ChangeFrequency =
  "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";

export type SitemapUrlType = {
  path: string;
  lastModified?: string | Date;
  changeFrequency?: ChangeFrequency;
  priority?: number;
};

const XML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};

function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => XML_ESCAPES[char] ?? char);
}

function toIsoDate(value: string | Date): string {
  return value instanceof Date
    ? value.toISOString()
    : new Date(value).toISOString();
}

export function makeSitemap(urls: Array<SitemapUrlType>): string {
  const entries = urls.flatMap((url) =>
    locales.map((locale) => {
      const parts = [
        `<loc>${escapeXml(localizeUrl(url.path, { locale }).href)}</loc>`,
      ];
      if (url.lastModified) {
        parts.push(`<lastmod>${toIsoDate(url.lastModified)}</lastmod>`);
      }
      if (url.changeFrequency) {
        parts.push(`<changefreq>${url.changeFrequency}</changefreq>`);
      }
      if (url.priority !== undefined) {
        parts.push(`<priority>${url.priority.toFixed(1)}</priority>`);
      }

      return `<url>${parts.join("")}</url>`;
    })
  );

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    entries.join("\n"),
    "</urlset>",
  ].join("\n");
}

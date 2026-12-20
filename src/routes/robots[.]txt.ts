import { locales, localizeUrl } from "#paraglide/runtime.js";
import { createFileRoute } from "@tanstack/react-router";

import { makeRobotsTxt, privateDisallowPaths } from "#/lib/robots";

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: () => {
        const origin = localizeUrl("/", { locale: "en" });
        const disallow = privateDisallowPaths(
          locales,
          (path, locale) => localizeUrl(path, { locale }).pathname
        );

        return new Response(
          makeRobotsTxt({
            rules: [
              {
                userAgent: "*",
                allow: "/",
                disallow,
              },
              {
                userAgent: [
                  "GPTBot",
                  "OAI-SearchBot",
                  "ChatGPT-User",
                  "ClaudeBot",
                  "Claude-SearchBot",
                  "Claude-User",
                  "anthropic-ai",
                  "PerplexityBot",
                  "Perplexity-User",
                  "Google-Extended",
                  "Applebot-Extended",
                  "Bingbot",
                  "DuckAssistBot",
                  "meta-externalagent",
                ],
                allow: "/",
                disallow,
              },
            ],
            sitemap: `${origin}/sitemap.xml`,
            comments: [
              `LLM-readable summary (English): ${localizeUrl("/llms.txt", { locale: "en" }).href}`,
              `LLM-readable summary (Arabic): ${localizeUrl("/llms.txt", { locale: "ar" }).href}`,
              `LLM-readable summary (French): ${localizeUrl("/llms.txt", { locale: "fr" }).href}`,
              `Full content (English): ${localizeUrl("/llms-full.txt", { locale: "en" }).href}`,
              `Full content (Arabic): ${localizeUrl("/llms-full.txt", { locale: "ar" }).href}`,
              `Full content (French): ${localizeUrl("/llms-full.txt", { locale: "fr" }).href}`,
            ],
            host: origin.hostname,
          }),
          {
            status: 200,
            headers: {
              "Content-Type": "text/plain; charset=utf-8",
              "X-Content-Type-Options": "nosniff",
              "Cache-Control":
                "public, max-age=3600, stale-while-revalidate=3600",
            },
          }
        );
      },
    },
  },
});

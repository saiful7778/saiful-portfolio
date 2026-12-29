import * as msg from "#paraglide/messages";
import { createFileRoute } from "@tanstack/react-router";

import { BACKGROUND_COLOR, THEME_COLOR_DARK } from "#/constant";
import { currentDir, currentLocale } from "#/lib/i18n";
import type { AppLocale } from "#/lib/i18n";

const manifest = (locale: AppLocale, dir: "rtl" | "ltr") => ({
  id: "/",
  name: msg.site_name(),
  short_name: msg.site_short_name(),
  description: msg.site_description(),
  lang: locale,
  dir,
  start_url: locale === "en" ? "/" : `/${locale}/`,
  scope: "/",
  display: "standalone",
  orientation: "portrait-primary",
  theme_color: THEME_COLOR_DARK,
  background_color: BACKGROUND_COLOR,
  categories: ["portfolio", "business", "productivity"],
  icons: [
    {
      src: "/android-chrome-192x192.png",
      sizes: "192x192",
      type: "image/png",
      purpose: "any",
    },
    {
      src: "/android-chrome-512x512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "any",
    },
    {
      src: "/web-app-manifest-192x192.png",
      sizes: "192x192",
      type: "image/png",
      purpose: "maskable",
    },
    {
      src: "/web-app-manifest-512x512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "maskable",
    },
  ],
});

export const Route = createFileRoute("/site.webmanifest")({
  server: {
    handlers: {
      GET: () => {
        return new Response(
          JSON.stringify(manifest(currentLocale(), currentDir())),
          {
            headers: { "Content-Type": "application/manifest+json" },
          }
        );
      },
    },
  },
});

import * as msg from "#paraglide/messages";
import { baseLocale, locales, localizeHref } from "#paraglide/runtime";
import * as discovered from "virtual:metadata";

import { THEME_COLOR_DARK, THEME_COLOR_LIGHT } from "#/constant";

import { env } from "./env";
import { currentLocale, localeMeta } from "./i18n";
import type { AppLocale } from "./i18n";
import { createMetadata } from "./metadata";

export const { globalMetadata, pageMetadata, createPageMetadata } =
  createMetadata({
    discovered,
    locale: {
      locales,
      current: currentLocale,
      ogLocale: (l) =>
        (localeMeta as Record<string, { ogLocale?: string } | undefined>)[l]
          ?.ogLocale ?? l,
      pathFor: (p, l) => localizeHref(p, { locale: l as AppLocale }),
      baseLocale,
    },
    defaults: () => ({
      metadataBase: env.VITE_SITE_URL,
      title: { default: msg.name(), template: `%s | ${msg.name()}` },
      description: msg.description(),
      themeColorDark: THEME_COLOR_DARK,
      themeColorLight: THEME_COLOR_LIGHT,
      applicationName: msg.name(),
      openGraph: {
        type: "website",
        siteName: msg.name(),
        url: localizeHref("/", { locale: currentLocale() }),
      },
      twitter: { card: "summary_large_image" },
      robots: {
        follow: true,
        index: true,
      },
      authors: [{ name: msg.name() }],
      // Manifests have no locale alternates, so each locale gets its own file.
      manifest:
        currentLocale() === baseLocale
          ? (discovered.manifest ?? "/site.webmanifest")
          : `/site.${currentLocale()}.webmanifest`,
    }),
  });

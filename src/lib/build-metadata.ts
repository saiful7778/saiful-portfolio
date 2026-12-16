import * as msg from "#paraglide/messages";
import { baseLocale, locales, localizeHref } from "#paraglide/runtime";
import * as discovered from "virtual:metadata";

import { THEME_COLOR_DARK, THEME_COLOR_LIGHT, X_URL } from "#/constant";

import { env } from "./env";
import { currentLocale, localeMeta } from "./i18n";
import type { AppLocale } from "./i18n";
import { profilePageJsonLD } from "./json-ld";
import { createMetadata } from "./metadata";

export const { globalMetadata, pageMetadata, createPageMetadata } =
  createMetadata({
    discovered,
    locale: {
      locales,
      baseLocale,
      currentLocale: currentLocale(),
      ogLocale: (l) => localeMeta[l as AppLocale].ogLocale,
      pathFor: (p, l) => localizeHref(p, { locale: l as AppLocale }),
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
      },
      twitter: {
        card: "summary_large_image",
        url: X_URL,
        site: X_URL,
        creator: X_URL,
      },
      robots: {
        follow: true,
        index: true,
      },
      authors: [{ name: msg.name() }],
      manifest:
        discovered.manifest ??
        localizeHref("/site.webmanifest", { locale: currentLocale() }),
      jsonLd: profilePageJsonLD(),
    }),
  });

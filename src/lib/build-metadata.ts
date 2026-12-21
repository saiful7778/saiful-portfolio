import * as msg from "#paraglide/messages";
import { baseLocale, locales, localizeHref } from "#paraglide/runtime";
import * as discovered from "virtual:metadata";

import { THEME_COLOR_DARK, THEME_COLOR_LIGHT, X_URL } from "#/constant";

import { env } from "./env";
import { currentLocale, localeMeta, withoutTrailingSlash } from "./i18n";
import type { AppLocale } from "./i18n";
import { profilePageJsonLD } from "./json-ld";
import { createMetadata } from "./metadata";
import type { Head, Metadata } from "./metadata";

export const { globalMetadata, pageMetadata, createPageMetadata } =
  createMetadata({
    discovered,
    locale: {
      locales,
      baseLocale,
      currentLocale,
      ogLocale: (l) => localeMeta[l as AppLocale].ogLocale,
      pathFor: (p, l) =>
        withoutTrailingSlash(localizeHref(p, { locale: l as AppLocale })),
    },
    defaults: () => ({
      metadataBase: env.VITE_SITE_URL,
      title: { default: msg.site_name(), template: `%s – ${msg.site_name()}` },
      description: msg.site_description(),
      themeColorDark: THEME_COLOR_DARK,
      themeColorLight: THEME_COLOR_LIGHT,
      applicationName: msg.site_name(),
      openGraph: {
        type: "website",
        siteName: msg.site_name(),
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
      authors: [{ name: msg.site_name() }],
      manifest:
        discovered.manifest ??
        localizeHref("/site.webmanifest", { locale: currentLocale() }),
      jsonLd: profilePageJsonLD(),
    }),
  });

/** Private pages (auth, dashboard): never indexed, no canonical. */
export const privatePageMetadata = (config: Metadata, extra?: Partial<Head>) =>
  pageMetadata({ robots: { index: false, follow: false }, ...config }, extra);

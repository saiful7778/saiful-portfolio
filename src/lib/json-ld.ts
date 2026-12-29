import * as msg from "#paraglide/messages";
import { locales, localizeHref } from "#paraglide/runtime.js";

import profileImage from "#/assets/images/saiful.jpg";
import {
  GITHUB_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  PERSONAL_PHONE,
  WHATSAPP_URL,
  X_URL,
} from "#/constant";
import { TECH_STACKS } from "#/constant/contents/tech-stacks";

import { env } from "./env";
import { currentLocale, withoutTrailingSlash } from "./i18n";
import { createJsonLd } from "./structured-data";

const siteUrl = env.VITE_SITE_URL;

const jsonLd = createJsonLd({
  siteUrl,
  locale: currentLocale,
  urlFor: (pathname) =>
    new URL(
      withoutTrailingSlash(localizeHref(pathname, { locale: currentLocale() })),
      siteUrl
    ).href,
});

const { person, website, graph, breadcrumbJsonLD: breadcrumb } = jsonLd;

export const {
  webPageJsonLD,
  faqJsonLD,
  articleJsonLD,
  creativeWorkJsonLD,
  serviceJsonLD,
  itemListJsonLD,
} = jsonLd;

/** Person + WebSite nodes, emitted site-wide from the root route. */
export const profilePageJsonLD = () =>
  graph(
    person({
      name: msg.site_name(),
      jobTitle: msg.site_role(),
      image: new URL(profileImage, siteUrl).href,
      description: msg.site_description(),
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lakshmipur",
        addressRegion: "Chattogram",
        addressCountry: "BD",
      },
      knowsAbout: [
        ...new Set(
          TECH_STACKS.flatMap(({ items }) =>
            items.map((i) => (typeof i === "string" ? i : i.name))
          )
        ),
      ],
      sameAs: [LINKEDIN_URL, GITHUB_URL, X_URL, INSTAGRAM_URL, WHATSAPP_URL],
      email: env.VITE_SUPPORT_MAIL,
      telephone: PERSONAL_PHONE,
    }),
    website({
      name: msg.site_name(),
      description: msg.site_description(),
      inLanguage: locales,
    })
  );

/** Home > parent? > current. */
export const breadcrumbJsonLD = (
  pathname: string,
  name: string,
  parent?: { pathname: string; name: string }
) =>
  breadcrumb([
    { pathname: "/", name: msg.site_name() },
    ...(parent ? [parent] : []),
    { pathname, name },
  ]);

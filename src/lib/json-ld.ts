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

const SCHEMA = "https://schema.org";
const siteUrl = env.VITE_SITE_URL;

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

/** Absolute, locale-aware URL for a site path. */
const absolute = (pathname: string) =>
  new URL(
    withoutTrailingSlash(localizeHref(pathname, { locale: currentLocale() })),
    siteUrl
  ).href;

export function profilePageJsonLD() {
  return {
    "@context": SCHEMA,
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: msg.site_name(),
        jobTitle: msg.site_role(),
        url: siteUrl,
        image: new URL(profileImage, siteUrl).href,
        description: msg.site_description(),
        address: { "@type": "PostalAddress", addressCountry: "BD" },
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
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: msg.site_name(),
        description: msg.site_description(),
        inLanguage: locales,
        publisher: { "@id": personId },
      },
    ],
  };
}

export function webPageJsonLD({
  pathname,
  name,
  description,
  type = "WebPage",
}: {
  pathname: string;
  name: string;
  description: string;
  type?: "WebPage" | "ProfilePage" | "ContactPage" | "CollectionPage";
}) {
  const url = absolute(pathname);
  return {
    "@context": SCHEMA,
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: currentLocale(),
    isPartOf: { "@id": websiteId },
    about: { "@id": personId },
    ...(type === "ProfilePage" ? { mainEntity: { "@id": personId } } : {}),
  };
}

/** Home > parent? > current, using localized URLs. */
export function breadcrumbJsonLD(
  pathname: string,
  name: string,
  parent?: { pathname: string; name: string }
) {
  const trail = [
    { pathname: "/", name: msg.site_name() },
    ...(parent ? [parent] : []),
    { pathname, name },
  ];
  return {
    "@context": SCHEMA,
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: absolute(crumb.pathname),
    })),
  };
}

export function faqJsonLD(items: Array<{ q: string; a: string }>) {
  return {
    "@context": SCHEMA,
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function articleJsonLD({
  pathname,
  headline,
  description,
  keywords,
  datePublished,
  dateModified,
}: {
  pathname: string;
  headline: string;
  description: string;
  keywords?: Array<string>;
  datePublished?: string;
  dateModified?: string;
}) {
  const url = absolute(pathname);
  return {
    "@context": SCHEMA,
    "@type": "TechArticle",
    "@id": `${url}#article`,
    headline,
    description,
    url,
    inLanguage: currentLocale(),
    author: { "@id": personId },
    publisher: { "@id": personId },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    isPartOf: { "@id": websiteId },
    ...(keywords?.length ? { keywords } : {}),
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
  };
}

export function creativeWorkJsonLD({
  pathname,
  name,
  description,
  keywords,
}: {
  pathname: string;
  name: string;
  description: string;
  keywords?: Array<string>;
}) {
  const url = absolute(pathname);
  return {
    "@context": SCHEMA,
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    name,
    description,
    url,
    inLanguage: currentLocale(),
    author: { "@id": personId },
    ...(keywords?.length ? { keywords } : {}),
  };
}

export function serviceJsonLD({
  pathname,
  name,
  description,
  serviceType,
}: {
  pathname: string;
  name: string;
  description: string;
  serviceType?: string;
}) {
  const url = absolute(pathname);
  return {
    "@context": SCHEMA,
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    description,
    url,
    provider: { "@id": personId },
    areaServed: "Worldwide",
    ...(serviceType ? { serviceType } : {}),
  };
}

export function itemListJsonLD({
  pathname,
  name,
  type,
  items,
}: {
  pathname: string;
  name: string;
  type: string;
  items: Array<{ name: string; description: string; pathname: string }>;
}) {
  return {
    "@context": SCHEMA,
    "@type": "ItemList",
    "@id": `${absolute(pathname)}#items`,
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": type,
        name: it.name,
        description: it.description,
        url: absolute(it.pathname),
      },
    })),
  };
}

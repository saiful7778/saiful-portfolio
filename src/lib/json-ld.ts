import * as msg from "#paraglide/messages";
import { locales, localizeHref } from "#paraglide/runtime.js";

import profileImage from "#/assets/images/saiful.jpg";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, X_URL } from "#/constant";

import { env } from "./env";
import { currentLocale } from "./i18n";

export const personId = `${env.VITE_SITE_URL}/#person`;
const websiteId = `${env.VITE_SITE_URL}/#website`;

export function profilePageJsonLD() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: msg.site_name(),
        jobTitle: msg.site_role(),
        url: env.VITE_SITE_URL,
        image: new URL(profileImage, env.VITE_SITE_URL).href,
        description: msg.site_description(),
        address: { "@type": "PostalAddress", addressCountry: "BD" },
        knowsAbout: [
          "TypeScript",
          "JavaScript",
          "React",
          "TanStack Start",
          "Node.js",
          "Cloudflare",
          "PostgreSQL",
          "Software architecture",
          "API design",
        ],
        sameAs: [LINKEDIN_URL, GITHUB_URL, X_URL],
        email: EMAIL,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: env.VITE_SITE_URL,
        name: msg.site_name(),
        description: msg.site_description(),
        inLanguage: locales,
        publisher: { "@id": personId },
      },
    ],
  };
}

const absolute = (pathname: string) =>
  new URL(
    localizeHref(pathname, { locale: currentLocale() }),
    env.VITE_SITE_URL
  ).href;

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
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: currentLocale(),
    isPartOf: { "@id": websiteId },
    about: { "@id": personId },
  };
}

/** Home > parent? > current, using localized URLs. */
export function breadcrumbJsonLD(
  pathname: string,
  name: string,
  parent?: { pathname: string; name: string }
) {
  let position = 0;
  const item = (itemName: string, itemPath: string) => ({
    "@type": "ListItem",
    position: ++position,
    name: itemName,
    item: absolute(itemPath),
  });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      item(msg.site_name(), "/"),
      ...(parent ? [item(parent.name, parent.pathname)] : []),
      item(name, pathname),
    ],
  };
}

export function faqJsonLD(items: Array<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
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
    "@context": "https://schema.org",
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

import * as msg from "#paraglide/messages";
import { locales } from "#paraglide/runtime.js";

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
        name: msg.name(),
        jobTitle: msg.role(),
        url: env.VITE_SITE_URL,
        image: new URL(profileImage, env.VITE_SITE_URL).href,
        description: msg.description(),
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
        name: msg.name(),
        description: msg.description(),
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
  mainEntity,
}: {
  pathname: string;
  name: string;
  description: string;
  type?: "WebPage" | "ProfilePage";
  mainEntity?: { "@id": string };
}) {
  const url = new URL(pathname, env.VITE_SITE_URL).href;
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
    ...(mainEntity && { mainEntity }),
  };
}

import * as msg from "#paraglide/messages";
import { locales } from "#paraglide/runtime";

import {
  GITHUB_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  LOCATION,
  PERSONAL_PHONE,
  WHATSAPP_URL,
  X_USERNAME,
} from "#/constant";
import { currentLocale } from "#/lib/i18n";
import { formatDateTz } from "#/utils/formatDate";

import pkg from "../../package.json";
import { env } from "./env";

const LIBRARIES = Object.keys(pkg.dependencies).sort();

export function makeHumansTxt(): string {
  const lastUpdate = formatDateTz(__BUILD_TIME__, "yyyy/MM/dd", undefined, {
    locale: currentLocale(),
  });

  return [
    "/* TEAM */",
    `Name: ${msg.site_name()}`,
    `Role: ${msg.site_role()}`,
    `Contact: ${env.VITE_SUPPORT_MAIL}`,
    `Phone: ${PERSONAL_PHONE}`,
    `WhatsApp: ${WHATSAPP_URL}`,
    `X: @${X_USERNAME}`,
    `GitHub: ${GITHUB_URL}`,
    `LinkedIn: ${LINKEDIN_URL}`,
    `Instagram: ${INSTAGRAM_URL}`,
    `From: ${LOCATION}`,
    "",
    "/* THANKS */",
    "Libraries used to build this site:",
    ...LIBRARIES.map((name) => `- ${name}`),
    "",
    "/* SITE */",
    `Last update: ${lastUpdate}`,
    `Language: ${locales.join(", ")}`,
    "Doctype: HTML5",
    "",
  ].join("\n");
}

import * as msg from "#paraglide/messages";
import { localizeUrl } from "#paraglide/runtime";

import {
  GITHUB_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  LOCATION,
  PAGES,
  WHATSAPP_URL,
  X_URL,
} from "#/constant";
import { briefsMd } from "#/constant/contents/brief";
import { caseStudiesMd } from "#/constant/contents/case-studies";
import { deploymentPlatformsMd } from "#/constant/contents/deployment-platforms";
import { factsMd } from "#/constant/contents/fact";
import { faqsMd } from "#/constant/contents/faqs";
import { goodFitsMd } from "#/constant/contents/good-fit";
import { growthsMd } from "#/constant/contents/growth";
import { heroStatementsMd } from "#/constant/contents/hero";
import { lookingForsMd } from "#/constant/contents/looking-for";
import { principlesMd } from "#/constant/contents/principles";
import { projectExperiencesMd, projectsMd } from "#/constant/contents/projects";
import { serviceDetailsMd } from "#/constant/contents/service-details";
import { servicesMd } from "#/constant/contents/services";
import { techStacksMd } from "#/constant/contents/tech-stacks";
import { workProcessesMd, workTimeLineMd } from "#/constant/contents/work";
import { aiWorkflowsMd } from "#/constant/contents/workflow";

import type { AppLocale } from "./i18n";

function siteOrigin(locale: AppLocale) {
  return new URL(localizeUrl("/", { locale }).href).origin;
}

const CONTACT_MD = [
  `- [LinkedIn](${LINKEDIN_URL})`,
  `- [GitHub](${GITHUB_URL})`,
  `- [X](${X_URL})`,
  `- [Instagram](${INSTAGRAM_URL})`,
  `- [WhatsApp](${WHATSAPP_URL})`,
  `- Location: ${LOCATION}`,
].join("\n");

export function llmsTxt(locale: AppLocale) {
  return (
    [
      `# ${msg.site_name()}`,
      "",
      `> ${msg.site_role()} ${msg.site_intro()}`,
      "",
      msg.site_note(),
      "",
      "## Pages",
      "",
      ...PAGES().map(
        (p) =>
          `- [${p.label}](${localizeUrl(p.path, { locale }).href}): ${p.summary}`
      ),
      "",
      "## Optional",
      "",
      `- [Full site content as one Markdown file](${localizeUrl("/llms-full.txt", { locale }).href})`,
      `- [Sitemap](${siteOrigin(locale)}/sitemap.xml)`,
      "",
      "## Contact",
      "",
      CONTACT_MD,
    ].join("\n") + "\n"
  );
}

export function llmsFullTxt(locale: AppLocale) {
  return (
    [
      `# ${msg.site_name()}: ${msg.site_role()}`,
      "",
      `> ${msg.site_tagline()}`,
      "",
      `Site: ${siteOrigin(locale)}`,
      "",
      heroStatementsMd(),
      factsMd(),
      servicesMd(),
      serviceDetailsMd(locale),
      workProcessesMd(),
      goodFitsMd(),
      faqsMd(),
      briefsMd(),
      projectsMd(),
      projectExperiencesMd(),
      caseStudiesMd(),
      `## ${msg.nav_about()}`,
      "",
      workTimeLineMd(),
      principlesMd(),
      aiWorkflowsMd(),
      growthsMd(),
      lookingForsMd(),
      techStacksMd(),
      deploymentPlatformsMd(),
      "",
      "## Contact",
      "",
      CONTACT_MD,
    ].join("\n") + "\n"
  );
}

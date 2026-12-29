import * as msg from "#paraglide/messages";

import { bullets } from "#/constant/contents/md";

import type { ProjectDetailsType } from "../project.schema";
import { businessDataDashboard } from "./business-data-dashboard";
import { expressDiFramework } from "./express-di-framework";

export const PROJECTS: Array<ProjectDetailsType> = [
  businessDataDashboard,
  expressDiFramework,
];

export const PROJECT_EXPERIENCES = (): Array<{
  title: string;
  body: string;
}> => [
  {
    title: msg.project_experience_1_title(),
    body: msg.project_experience_1_body(),
  },
  {
    title: msg.project_experience_2_title(),
    body: msg.project_experience_2_body(),
  },
  {
    title: msg.project_experience_3_title(),
    body: msg.project_experience_3_body(),
  },
  {
    title: msg.project_experience_4_title(),
    body: msg.project_experience_4_body(),
  },
  {
    title: msg.project_experience_5_title(),
    body: msg.project_experience_5_body(),
  },
  {
    title: msg.project_experience_6_title(),
    body: msg.project_experience_6_body(),
  },
  {
    title: msg.project_experience_7_title(),
    body: msg.project_experience_7_body(),
  },
];

export function projectExperiencesMd() {
  return `### ${msg.project_experience_title()}\n\n${bullets(PROJECT_EXPERIENCES().map((e) => `${e.title}: ${e.body}`))}\n`;
}

export function projectsMd() {
  const out: Array<string> = ["## Works", ""];
  for (const p of PROJECTS) {
    out.push(
      `### ${p.title}`,
      "",
      `Type: ${p.kindLabel} · Status: ${p.status}`,
      `Role: ${p.role}`,
      `Engagement: ${p.engagement}`,
      `Stack: ${p.stack.map((it) => (typeof it === "string" ? it : it.name)).join(", ")}`,
      "",
      p.summary,
      "",
      `**Context** ${p.context}`,
      "",
      `**Problem** ${p.problem}`,
      "",
      "**Approach**",
      "",
      bullets(p.approach),
      "",
      "**Decisions and trade-offs**",
      "",
      ...p.decisions.map(
        (d) =>
          `- ${d.title}: ${d.body}${d.tradeoff ? ` Trade-off: ${d.tradeoff}` : ""}`
      ),
      "",
      "**Delivery**",
      "",
      bullets(p.delivery),
      "",
      "**Reflection**",
      "",
      bullets(p.reflection),
      "",
      `**Not published**: ${p.notPublished}`,
      ""
    );
  }
  return out.join("\n");
}

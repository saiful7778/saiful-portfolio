import * as msg from "#paraglide/messages";
import {
  CloudUpload,
  LayoutDashboard,
  Lightbulb,
  Server,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { bullets } from "./md";

export type ServiceType = {
  id: string;
  slug?: string;
  title: string;
  summary: string;
  icon: LucideIcon;
  gets: Array<string>;
  goodFor: string;
};

export const SERVICES = (): Array<ServiceType> => [
  {
    id: "idea",
    slug: "saas-mvp-development",
    title: msg.services_idea_title(),
    summary: msg.services_idea_summary(),
    icon: Lightbulb,
    gets: [
      msg.services_idea_gets_1(),
      msg.services_idea_gets_2(),
      msg.services_idea_gets_3(),
    ],
    goodFor: msg.services_idea_good_for(),
  },
  {
    id: "dashboards",
    slug: "business-dashboards",
    title: msg.services_dashboards_title(),
    summary: msg.services_dashboards_summary(),
    icon: LayoutDashboard,
    gets: [
      msg.services_dashboards_gets_1(),
      msg.services_dashboards_gets_2(),
      msg.services_dashboards_gets_3(),
    ],
    goodFor: msg.services_dashboards_good_for(),
  },
  {
    id: "backend",
    slug: "backend-api-development",
    title: msg.services_backend_title(),
    summary: msg.services_backend_summary(),
    icon: Server,
    gets: [
      msg.services_backend_gets_1(),
      msg.services_backend_gets_2(),
      msg.services_backend_gets_3(),
      msg.services_backend_gets_4(),
    ],
    goodFor: msg.services_backend_good_for(),
  },
  {
    id: "ai",
    slug: "ai-integration",
    title: msg.services_ai_title(),
    summary: msg.services_ai_summary(),
    icon: Sparkles,
    gets: [
      msg.services_ai_gets_1(),
      msg.services_ai_gets_2(),
      msg.services_ai_gets_3(),
    ],
    goodFor: msg.services_ai_good_for(),
  },
  {
    id: "deploy",
    title: msg.services_deploy_title(),
    summary: msg.services_deploy_summary(),
    icon: CloudUpload,
    gets: [
      msg.services_deploy_gets_1(),
      msg.services_deploy_gets_2(),
      msg.services_deploy_gets_3(),
    ],
    goodFor: msg.services_deploy_good_for(),
  },
];

export function servicesMd() {
  const lines = ["## Services", "", msg.services_intro(), ""];
  for (const s of SERVICES()) {
    lines.push(
      `### ${s.title}`,
      "",
      s.summary,
      "",
      "What you get:",
      "",
      bullets(s.gets),
      "",
      `${msg.services_good_for()}: ${s.goodFor}`,
      ""
    );
  }
  return lines.join("\n");
}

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

export const SERVICES: Array<{
  id: string;
  title: string;
  summary: string;
  icon: LucideIcon;
  gets: Array<string>;
  goodFor: string;
}> = [
  {
    id: "idea",
    title: msg.service_idea_title(),
    summary: msg.service_idea_summary(),
    icon: Lightbulb,
    gets: [
      msg.service_idea_gets_1(),
      msg.service_idea_gets_2(),
      msg.service_idea_gets_3(),
    ],
    goodFor: msg.service_idea_good_for(),
  },
  {
    id: "dashboards",
    title: msg.service_dashboards_title(),
    summary: msg.service_dashboards_summary(),
    icon: LayoutDashboard,
    gets: [
      msg.service_dashboards_gets_1(),
      msg.service_dashboards_gets_2(),
      msg.service_dashboards_gets_3(),
    ],
    goodFor: msg.service_dashboards_good_for(),
  },
  {
    id: "backend",
    title: msg.service_backend_title(),
    summary: msg.service_backend_summary(),
    icon: Server,
    gets: [
      msg.service_backend_gets_1(),
      msg.service_backend_gets_2(),
      msg.service_backend_gets_3(),
      msg.service_backend_gets_4(),
    ],
    goodFor: msg.service_backend_good_for(),
  },
  {
    id: "ai",
    title: msg.service_ai_title(),
    summary: msg.service_ai_summary(),
    icon: Sparkles,
    gets: [
      msg.service_ai_gets_1(),
      msg.service_ai_gets_2(),
      msg.service_ai_gets_3(),
    ],
    goodFor: msg.service_ai_good_for(),
  },
  {
    id: "deploy",
    title: msg.service_deploy_title(),
    summary: msg.service_deploy_summary(),
    icon: CloudUpload,
    gets: [
      msg.service_deploy_gets_1(),
      msg.service_deploy_gets_2(),
      msg.service_deploy_gets_3(),
    ],
    goodFor: msg.service_deploy_good_for(),
  },
];

export function servicesMd() {
  const lines = ["## Services", "", msg.service_intro(), ""];
  for (const s of SERVICES) {
    lines.push(
      `### ${s.title}`,
      "",
      s.summary,
      "",
      "What you get:",
      "",
      bullets(s.gets),
      "",
      `${msg.service_good_for()}: ${s.goodFor}`,
      ""
    );
  }
  return lines.join("\n");
}

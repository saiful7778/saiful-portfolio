import { browserImageProcessing } from "./browser-image-processing";
import { browserPdfGeneration } from "./browser-pdf-generation";
import { clientSideProcessingArchitecture } from "./client-side-processing-architecture";
import { queuedEmailDelivery } from "./queued-email-delivery";
import { redisPubsubNotifications } from "./redis-pubsub-notifications";
import { redisWebsocketScaling } from "./redis-websocket-scaling";
import { reliableBackgroundProcessing } from "./reliable-background-processing";
import { resumableChunkedUploads } from "./resumable-chunked-uploads";
import { selfHostedObservability } from "./self-hosted-observability";
import { turnstileBotProtection } from "./turnstile-bot-protection";
import type { CaseStudy } from "./types";

export const CASE_STUDIES = [
  redisWebsocketScaling,
  redisPubsubNotifications,
  queuedEmailDelivery,
  resumableChunkedUploads,
  browserImageProcessing,
  browserPdfGeneration,
  selfHostedObservability,
  reliableBackgroundProcessing,
  clientSideProcessingArchitecture,
  turnstileBotProtection,
];

export function getCaseStudiesByProject(projectSlug: string): Array<CaseStudy> {
  return CASE_STUDIES.filter((c) => c.relatedProjects.includes(projectSlug));
}

export const CASE_STUDY_CATEGORIES: Array<{
  value: string;
  label: string;
}> = [
  { value: "backend-architecture", label: "Backend architecture" },
  { value: "real-time-systems", label: "Real-time systems" },
  { value: "event-driven-architecture", label: "Event-driven architecture" },
  { value: "performance-optimization", label: "Performance optimization" },
  { value: "file-and-media-processing", label: "File & media processing" },
  {
    value: "infrastructure-and-observability",
    label: "Infrastructure & observability",
  },
  {
    value: "security-and-abuse-prevention",
    label: "Security & abuse prevention",
  },
  { value: "system-design", label: "System design" },
];

export function caseStudiesMd() {
  const out = ["## Case Studies", ""];
  for (const c of CASE_STUDIES) {
    out.push(
      `### ${c.title}`,
      "",
      `Category: ${c.category}`,
      `Type: ${c.caseStudyType}`,
      "",
      c.summary,
      "",
      `- Problem: ${c.tldr.problem}`,
      `- Solution: ${c.tldr.solution}`,
      `- Key decision: ${c.tldr.decision}`,
      `- Outcome: ${c.tldr.outcome}`,
      ""
    );
  }
  return out.join("\n");
}

import browserServerSplitAnim from "#/assets/lottie/browser-server-split.json";

import type { CaseStudy } from "./types";

export const clientSideProcessingArchitecture: CaseStudy = {
  slug: "client-side-processing-architecture",
  lottieIconData: browserServerSplitAnim,
  title: "Browser-side Processing as a Server Cost Optimization Strategy",
  summary:
    "A decision framework for choosing what work belongs in the browser, what belongs on the server, and when a hybrid approach is safer.",
  category: "System Design",
  categoryId: "system-design",
  caseStudyType: "System design",
  technologies: [
    { name: "TypeScript", slug: "typescript" },
    { name: "React", slug: "react" },
    { name: "Node.js", slug: "nodedotjs" },
  ],
  relatedProjects: [],
  tldr: {
    problem:
      "Teams often default to server-side processing even for work the client can do safely, or move sensitive work to the client without considering trust boundaries.",
    solution:
      "Use a simple decision framework: authority, cost, device capability, data sensitivity and failure mode.",
    decision:
      "Put non-authoritative, user-specific, low-risk transforms in the browser when it improves UX; keep authoritative or sensitive processing on the server.",
    outcome:
      "A reusable way to reason about image/PDF and similar workloads. This is an architectural framework, not a benchmark report.",
  },
  context: [
    "Modern browsers can resize images, generate PDFs and transform data. That creates an option: do the work on the user's device or on your server.",
    "The right answer depends on trust, cost and user experience, not on preference alone.",
  ],
  problem: [
    "Server-only processing can waste CPU/bandwidth for predictable transforms.",
    "Client-only processing can create trust and consistency problems.",
    "Without a framework, teams make inconsistent choices across features.",
  ],
  investigation: [
    "Compared two concrete examples: image preprocessing before upload and browser-side PDF generation.",
    "Identified decision axes: trust/authority, data sensitivity, device variability, file size, latency, infrastructure cost, observability.",
  ],
  requirements: [
    "Preserve security and data integrity.",
    "Improve UX/cost only when safe.",
    "Make the decision explainable and repeatable.",
    "Allow hybrid designs.",
  ],
  proposedArchitecture: {
    intro:
      "Decide per workload, not globally. Use the browser for convenience transforms; use the server for authority.",
    points: [
      "Browser: preview, resize, compress, draft PDF, local validation.",
      "Server: auth, authorization, final validation, canonical records, heavy/regulated processing.",
      "Hybrid: browser prepares, server verifies/reprocesses when needed.",
    ],
  },
  implementation: [
    {
      type: "comparison",
      title: "Decision matrix",
      columns: ["Factor", "Prefer browser", "Prefer server"],
      rows: [
        [
          "Authority",
          "Non-authoritative convenience output",
          "Canonical/regulated output",
        ],
        [
          "Data sensitivity",
          "Low-risk local transform",
          "Sensitive or compliance-bound data",
        ],
        [
          "Cost/latency",
          "Avoidable upload/CPU cost",
          "Centralized heavy compute",
        ],
        [
          "Device variability",
          "Small/medium workloads",
          "Large or device-sensitive workloads",
        ],
        [
          "Failure handling",
          "Can retry/fallback easily",
          "Needs controlled retries/logging",
        ],
      ],
    },
    {
      type: "list",
      title: "Examples",
      items: [
        "Image resize before upload: browser first, server validates (and may reprocess critical assets).",
        "PDF for user download from visible data: browser is often enough.",
        "Invoice/tax/legal PDF: prefer server-side authoritative generation.",
        "Video transcoding: server/background pipeline.",
      ],
    },
  ],
  decisions: [
    {
      type: "decision",
      title: "Key decisions",
      decisions: [
        {
          title: "Trust boundary stays on server",
          chosen: "Client can optimize; server validates.",
          why: "Client-side code is user-controlled and device-dependent.",
          tradeoff: "Some duplicate logic, but safe defaults.",
        },
        {
          title: "Hybrid by default for important assets",
          chosen: "Browser prepare + server verify when asset matters.",
          why: "Gets UX benefits without giving up correctness.",
          tradeoff: "More implementation paths, better control.",
        },
      ],
    },
  ],
  verification: [
    "For each candidate workload, answer: what happens if the client output is wrong/malicious?",
    "Measure payload size and user wait time before/after client-side prep.",
    "Test low-end devices and fallback paths.",
  ],
  outcome: [
    "A clear decision framework that explains why image/PDF work can move to the browser in some cases and must stay server-side in others.",
  ],
  limitations: [
    "Not a performance benchmark.",
    "Real decisions still depend on the specific product.",
    "Browser capabilities change over time and by device.",
  ],
  futureImprovements: [
    "Add real measurements when a concrete project needs them.",
    "Create reusable upload/document utilities with shared validation rules.",
  ],
  takeaways: [
    "Browser-side processing is a placement decision, not a shortcut.",
    "Keep authority on the server; move convenience to the client.",
    "Hybrid designs are often the practical answer.",
  ],
};

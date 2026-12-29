import observabilityAnim from "#/assets/lottie/observability.json";

import type { CaseStudyDetailsType } from "../caseStudy.schema";

export const selfHostedObservability: CaseStudyDetailsType = {
  slug: "self-hosted-observability",
  lottieIconData: observabilityAnim,
  title: "Self-hosted Observability with Caddy, Grafana, Prometheus and Loki",
  summary:
    "A practical observability baseline for a self-hosted VPS stack: reverse proxy logs, metrics, log aggregation and dashboards.",
  category: "Infrastructure and Observability",
  categoryId: "infrastructure-and-observability",
  caseStudyType: "Engineering exploration",
  featured: true,
  technologies: [
    { name: "Caddy", slug: "caddy" },
    { name: "Grafana", slug: "grafana" },
    { name: "Prometheus", slug: "prometheus" },
    "Loki",
    { name: "Docker", slug: "docker" },
  ],
  relatedProjects: ["business-data-dashboard"],
  tldr: {
    problem:
      "A self-hosted app without metrics and centralized logs is hard to debug and operate confidently.",
    solution:
      "Use Caddy as the edge proxy, Prometheus for metrics scraping, Loki for logs, and Grafana for dashboards.",
    decision:
      "Start with a small observability baseline on the same VPS stack, covering only what is actually configured.",
    outcome:
      "Better visibility into requests, errors and runtime behavior. It adds resource and maintenance overhead on a small server.",
  },
  context: [
    "When deploying applications on a VPS, you own both the application and the operating environment. Failures can come from the app, proxy, container runtime, disk, memory or external dependencies.",
    "Without observability, debugging means ad-hoc SSH sessions and guesswork.",
  ],
  problem: [
    "Logs are scattered across containers and services.",
    "No quick view of request rate, errors, CPU/memory or uptime.",
    "Troubleshooting after an incident lacks timeline and evidence.",
  ],
  investigation: [
    "Listed the signals needed: HTTP access logs, application logs, container/host metrics, service health.",
    "Mapped low-cost tools that fit a Docker/VPS setup.",
    "Defined access boundaries: dashboards and metrics endpoints should not be public by default.",
  ],
  requirements: [
    "Central place to view logs and basic metrics.",
    "Reverse proxy in front of services with TLS.",
    "Minimal setup that fits a small VPS.",
    "Private access to observability UIs/endpoints.",
  ],
  proposedArchitecture: {
    intro:
      "Caddy terminates traffic and proxies apps. Prometheus scrapes metrics. Promtail/agent ships logs to Loki. Grafana visualizes both.",
    points: [
      "Caddy: reverse proxy/TLS, access logs.",
      "App/services: expose health endpoints and structured logs.",
      "Prometheus: scrapes metrics endpoints on an internal network.",
      "Loki: stores aggregated logs.",
      "Grafana: dashboards for metrics and logs.",
    ],
  },
  implementation: [
    {
      type: "list",
      title: "Baseline setup",
      items: [
        "Run observability services with Docker Compose on a private network.",
        "Expose only Caddy publicly; keep Grafana/Prometheus/Loki private or protected.",
        "Configure Prometheus scrape targets for available services.",
        "Ship container/app logs to Loki.",
        "Create basic dashboards for request rate, error rate, latency and resource usage where metrics exist.",
      ],
    },
    {
      type: "callout",
      title: "Security note",
      body: "Observability endpoints can leak sensitive operational data. Keep them behind authentication, private networking, or a restricted access path. Do not expose Prometheus/Loki endpoints publicly without protection.",
      tone: "warning",
    },
  ],
  decisions: [
    {
      type: "decision",
      title: "Key decisions",
      decisions: [
        {
          title: "Self-hosted baseline over managed observability",
          chosen: "Prometheus + Loki + Grafana.",
          why: "Fits a VPS/Docker setup, keeps data in the same environment, and teaches the fundamentals.",
          alternatives:
            "Managed SaaS observability; cloud-native logs/metrics only.",
          advantages: ["Control", "Low direct cost", "Good learning value"],
          disadvantages: [
            "You operate it",
            "Uses VPS resources",
            "Needs backup/retention planning",
          ],
          tradeoff:
            "More operational responsibility in exchange for control and simplicity of tooling.",
        },
      ],
    },
  ],
  verification: [
    "Confirm Prometheus targets are up.",
    "Generate requests and confirm logs appear in Loki/Grafana.",
    "Check dashboards render metrics for configured services.",
    "Verify observability UIs are not publicly exposed without auth.",
  ],
  outcome: [
    "The deployment has a basic way to inspect logs and metrics instead of relying on ad-hoc server access.",
    "The stack is small and can grow as needs become clear.",
  ],
  limitations: [
    "Resource overhead on small VPS instances.",
    "Dashboards/alerts are only useful if maintained.",
    "Alerts, tracing and retention policies are not configured yet.",
  ],
  futureImprovements: [
    "Add alert rules for error spikes, disk and memory pressure.",
    "Define log/metrics retention policies.",
    "Add tracing when request paths cross multiple services.",
  ],
  takeaways: [
    "Build observability into deployment from the start.",
    "Start with a small baseline you understand.",
    "Protect observability endpoints like any admin surface.",
  ],
};

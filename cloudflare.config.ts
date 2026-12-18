import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
    name: "saiful-portfolio",
    compatibilityDate: "2026-12-08",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "src/server.ts",
    assets: { htmlHandling: "drop-trailing-slash" },
    domains: ["saifulislamrafi.com"],
    env: {
      RATE_LIMITER: {
        type: "rate-limit",
        namespace: "1001",
        simple: { limit: 60, period: 60 },
      },
    },
    observability: { enabled: true },
  },
} satisfies CloudflareConfig;

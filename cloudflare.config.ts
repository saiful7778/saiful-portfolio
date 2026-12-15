import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
    name: "saiful-portfolio",
    compatibilityDate: "2026-12-08",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "src/server.ts",
    observability: { enabled: true },
  },
} satisfies CloudflareConfig;

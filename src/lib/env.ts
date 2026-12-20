import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

import type { LogLevel } from "./logger";

export const EnvSchema = z.enum([
  "development",
  "production",
  "staging",
  "test",
] as const);

export const env = createEnv({
  skipValidation: process.env.SKIP_ENV_VALIDATION === "true",
  server: {
    ENVIRONMENT: EnvSchema.default("development"),
    LOG_LEVEL: z.enum([
      "fatal",
      "error",
      "warn",
      "info",
      "debug",
      "trace",
    ] as Array<LogLevel>),
    RESEND_API_KEY: z.string(),
    RESEND_BASE_URL: z.url(),
    RESEND_INBOUND_WEBHOOK_SECRET: z.string().trim().optional(),
    RESEND_OUTBOUND_WEBHOOK_SECRET: z.string().trim().optional(),
    RESEND_EVENT_WEBHOOK_SECRET: z.string().trim().optional(),
    BETTER_AUTH_SECRET: z.string(),
    TURNSTILE_SECRET_KEY: z.string().trim(),
  },
  clientPrefix: "VITE_",
  client: {
    VITE_ENVIRONMENT: EnvSchema.default("development"),
    VITE_SITE_URL: z.url(),
    VITE_SUPPORT_MAIL: z.email(),
    VITE_SYSTEM_MAIL: z.email(),
    VITE_TURNSTILE_SITE_KEY: z.string().trim(),
  },
  runtimeEnv:
    typeof window === "undefined"
      ? { ...process.env, ...import.meta.env }
      : import.meta.env,
  emptyStringAsUndefined: true,
});

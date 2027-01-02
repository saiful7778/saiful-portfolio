import { bindings, defineConfig, triggers } from "cf/config";

export default defineConfig((ctx) => {
  switch (ctx.mode) {
    case "production": {
      return {
        worker: {
          name: "saiful-portfolio-production",
          compatibilityDate: "2026-11-17",
          compatibilityFlags: ["nodejs_compat"],
          entrypoint: "src/server.ts",
          assets: { htmlHandling: "drop-trailing-slash" },
          workersDev: true,
          observability: {
            enabled: true,
            logs: { enabled: true, headSamplingRate: 1 },
            traces: { enabled: true, headSamplingRate: 0.1 },
            issues: { enabled: true },
          },
          domains: ["saifulislamrafi.com"],
          triggers: [
            triggers.queue({
              name: "mail-queue",
              deadLetterQueue: "mail-queue-dlq",
              maxRetries: 3,
            }),
          ],
          env: {
            ENVIRONMENT: bindings.text("production"),
            VITE_ENVIRONMENT: bindings.text("production"),
            VITE_SITE_URL: bindings.text("https://saifulislamrafi.com"),
            LOG_LEVEL: bindings.text("warn"),
            VITE_SUPPORT_MAIL: bindings.text("saiful@mail.saifulislamrafi.com"),
            VITE_SYSTEM_MAIL: bindings.text(
              "notification@mail.saifulislamrafi.com"
            ),
            VITE_TURNSTILE_SITE_KEY: bindings.text("0x4AAAAAAG4MjIDkeJazmfMx"),
            RESEND_API_KEY: bindings.secret(),
            RESEND_BASE_URL: bindings.secret(),
            RESEND_INBOUND_WEBHOOK_SECRET: bindings.secret(),
            RESEND_OUTBOUND_WEBHOOK_SECRET: bindings.secret(),
            RESEND_EVENT_WEBHOOK_SECRET: bindings.secret(),
            BETTER_AUTH_SECRET: bindings.secret(),
            TURNSTILE_SECRET_KEY: bindings.secret(),
            VITE_SENTRY_DSN: bindings.secret(),
            TRUSTED_ORIGINS: bindings.text("https://saifulislamrafi.com"),
            DOMAIN: bindings.text("saifulislamrafi.com"),
            DB: bindings.d1({
              name: "saiful-portfolio-db",
              id: "b54c1fd4-6f7f-494b-a9e2-42c62a6d1367",
              dev: {
                remote: false,
              },
            }),
            MAIL_QUEUE: bindings.queue({
              name: "mail-queue",
            }),
            RATE_LIMITER: bindings.rateLimit({
              namespace: "1001",
              simple: {
                limit: 60,
                period: 60,
              },
            }),
          },
        },
      };
    }
    default: {
      return {
        worker: {
          name: "saiful-portfolio",
          compatibilityDate: "2026-11-17",
          compatibilityFlags: ["nodejs_compat"],
          entrypoint: "src/server.ts",
          assets: { htmlHandling: "drop-trailing-slash" },
          workersDev: true,
          observability: {
            enabled: true,
            logs: { enabled: true, headSamplingRate: 1 },
            traces: { enabled: true, headSamplingRate: 0.1 },
            issues: { enabled: true },
          },
          triggers: [
            triggers.queue({
              name: "mail-queue",
              deadLetterQueue: "mail-queue-dlq",
              maxRetries: 3,
            }),
          ],
          env: {
            ENVIRONMENT: bindings.text("development"),
            VITE_ENVIRONMENT: bindings.text("development"),
            VITE_SITE_URL: bindings.text("http://localhost:3000"),
            LOG_LEVEL: bindings.text("info"),
            VITE_SUPPORT_MAIL: bindings.text("saiful@mail.saifulislamrafi.com"),
            VITE_SYSTEM_MAIL: bindings.text(
              "notification@mail.saifulislamrafi.com"
            ),
            VITE_TURNSTILE_SITE_KEY: bindings.text("0x4AAAAAAG4MjIDkeJazmfMx"),
            RESEND_API_KEY: bindings.secret(),
            RESEND_BASE_URL: bindings.secret(),
            RESEND_INBOUND_WEBHOOK_SECRET: bindings.secret(),
            RESEND_OUTBOUND_WEBHOOK_SECRET: bindings.secret(),
            RESEND_EVENT_WEBHOOK_SECRET: bindings.secret(),
            BETTER_AUTH_SECRET: bindings.secret(),
            TURNSTILE_SECRET_KEY: bindings.secret(),
            VITE_SENTRY_DSN: bindings.secret(),
            TRUSTED_ORIGINS: bindings.text("http://localhost:3000"),
            DOMAIN: bindings.text("localhost"),
            DB: bindings.d1({
              name: "saiful-portfolio-db",
              id: "00000000-0000-4000-8000-000000000000",
              dev: {
                remote: false,
              },
            }),
            MAIL_QUEUE: bindings.queue({
              name: "mail-queue",
            }),
            RATE_LIMITER: bindings.rateLimit({
              namespace: "1001",
              simple: {
                limit: 60,
                period: 60,
              },
            }),
          },
        },
      };
    }
  }
});

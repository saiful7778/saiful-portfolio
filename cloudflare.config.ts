import { bindings, defineConfig } from "cf/config";

export default defineConfig(({ mode }) => {
  const isProduction = mode === "production";

  return {
    worker: {
      name: "saiful-portfolio",
      compatibilityDate: "2026-11-17",
      compatibilityFlags: ["nodejs_compat"],
      entrypoint: "src/server.ts",
      assets: { htmlHandling: "drop-trailing-slash" },
      domains: isProduction ? ["saifulislamrafi.com"] : [],
      workersDev: true,
      observability: { enabled: true },
      env: {
        DB: bindings.d1({
          id: "b54c1fd4-6f7f-494b-a9e2-42c62a6d1367",
          name: "saiful-portfolio-db",
          dev: { remote: isProduction },
        }),
        RATE_LIMITER: bindings.rateLimit({
          namespace: "1001",
          simple: { limit: 60, period: 60 },
        }),
        ENVIRONMENT: bindings.text(isProduction ? "production" : "development"),
        VITE_ENVIRONMENT: bindings.text(
          isProduction ? "production" : "development"
        ),
      },
    },
  };
});

import { cloudflare } from "@cloudflare/vite-plugin";
import { paraglideVitePlugin } from "@inlang/paraglide-js";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import { publicMetadata } from "./plugins/metadata-plugin.ts";

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  define: {
    __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
  },
  server: {
    port: 3000,
  },
  preview: {
    port: 4173,
  },
  plugins: [
    publicMetadata(),
    paraglideVitePlugin({
      project: "./project.inlang",
      outdir: "./paraglide",
      strategy: ["url", "cookie", "preferredLanguage", "baseLocale"],
    }),
    devtools(),
    cloudflare({
      viteEnvironment: { name: "ssr" },
      persistState: {
        path: ".wrangler",
      },
    }),
    tailwindcss(),
    tanstackStart({
      pages: [
        { path: "/" },
        { path: "/ar" },
        { path: "/ar/services" },
        { path: "/ar/works" },
      ],
      prerender: { enabled: true, crawlLinks: true },
    }),
    viteReact(),
  ],
});

export default config;

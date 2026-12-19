import { readdirSync } from "node:fs";
import { join } from "node:path";

import { defineConfig } from "drizzle-kit";

// Matches `persistState.path` in vite.config.ts; Miniflare keeps D1 under v3.
const D1_DIR = ".wrangler/v3/d1/miniflare-D1DatabaseObject";

function localDatabaseUrl(): string {
  const file = readdirSync(D1_DIR).find(
    (name) => name.endsWith(".sqlite") && name !== "metadata.sqlite"
  );

  if (!file) {
    throw new Error(
      `No local D1 database in ${D1_DIR}. Run \`pnpm db:migrate:local\` first.`
    );
  }

  return `file:${join(D1_DIR, file)}`;
}

export default defineConfig({
  dialect: "sqlite",
  schema: "./src/db/schemas/**",
  dbCredentials: { url: localDatabaseUrl() },
});

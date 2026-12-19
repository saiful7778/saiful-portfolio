import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

config();

const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
const databaseId = process.env.CLOUDFLARE_DATABASE_ID;

if (!accountId || !databaseId) {
  throw new Error("Set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_DATABASE_ID");
}

// Prefer an explicit D1 token from .env. `wrangler login` stores an OAuth
// token with D1 access, so the studio also works without a separate API token.
function wranglerOAuthToken(): string | undefined {
  const configHome = process.env.XDG_CONFIG_HOME ?? join(homedir(), ".config");
  const configPath = join(configHome, ".wrangler", "config", "default.toml");

  try {
    const wranglerConfig = readFileSync(configPath, "utf8");
    return wranglerConfig.match(/^oauth_token = "(.*)"$/m)?.[1];
  } catch {
    return undefined;
  }
}

const token =
  process.env.CLOUDFLARE_D1_TOKEN ||
  process.env.CLOUDFLARE_API_TOKEN ||
  wranglerOAuthToken();

if (!token) {
  throw new Error("Set CLOUDFLARE_D1_TOKEN or run `pnpm exec wrangler login`.");
}

export default defineConfig({
  dialect: "sqlite",
  driver: "d1-http",
  schema: "./src/db/schemas/**",
  dbCredentials: { accountId, databaseId, token },
});

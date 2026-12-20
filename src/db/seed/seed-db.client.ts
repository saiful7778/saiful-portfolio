import { getPlatformProxy } from "wrangler";

import { createDrizzleClient } from "../clients/drizzle-client";

type SeedEnv = {
  DB: Parameters<typeof createDrizzleClient>[0];
};

export async function seedDbClient() {
  const configPath = process.env.WRANGLER_CONFIG_PATH;
  const isRemote = process.env.SEED_REMOTE === "true";

  if (!configPath) {
    throw new Error(
      "WRANGLER_CONFIG_PATH must point to an app's wrangler config file"
    );
  }

  console.log(
    `🔌 Connecting to the ${isRemote ? `remote` : "local"} D1 database via ${configPath}\n`
  );

  const { env, dispose } = await getPlatformProxy<SeedEnv>({
    configPath,
    environment: isRemote ? "production" : undefined,
    remoteBindings: isRemote,
    persist: isRemote ? false : { path: ".cloudflare/state/v3" },
  });

  const db = createDrizzleClient(env.DB);

  return { db, dispose };
}

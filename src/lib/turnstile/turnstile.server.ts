import { env } from "#/lib/env";

/**
 * Turnstile must report our own hostname. Local aliases are accepted only in
 * development, so a deployed environment never trusts a token solved locally.
 */
export function expectedTurnstileHostnames(): Array<string> {
  const hostnames = [new URL(env.VITE_SITE_URL).hostname];
  const isLocal =
    env.ENVIRONMENT === "development" || env.ENVIRONMENT === "test";

  if (isLocal) {
    hostnames.push("localhost", "127.0.0.1");
  }

  return [...new Set(hostnames)];
}

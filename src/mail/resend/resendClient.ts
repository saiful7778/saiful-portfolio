import { Resend } from "resend";

import { env } from "#/lib/env";

let client: Resend | undefined;

/**
 * Resolve the Resend client on demand.
 *
 * `new Resend(undefined)` throws and `RESEND_API_KEY` only exists in the Worker
 * runtime, so the client must never be built at module scope: the build, the
 * prerender and tests also load these modules, where the key is absent.
 */
export function getResendClient(): Resend {
  if (client) return client;

  client = new Resend(env.RESEND_API_KEY, { baseUrl: env.RESEND_BASE_URL });

  return client;
}

import type { IMailTransport } from "./mailTransport.types";
import { ResendMailTransport } from "./resend.transport";

/**
 * Build the mail transport.
 *
 * Resend is the only transport. The credentials come from the Worker env
 * passed in by the queue consumer, so importing this module never validates
 * them (the build and prerender have no secrets).
 */
export function createMailTransport(
  env: Pick<Env, "RESEND_API_KEY" | "RESEND_BASE_URL">
): IMailTransport {
  return new ResendMailTransport(env.RESEND_API_KEY, env.RESEND_BASE_URL);
}

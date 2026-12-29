import type { IMailTransport } from "./mailTransport.types";
import { ResendMailTransport } from "./resend.transport";
import type { ResendMailTransportConfig } from "./resend.transport";

export type MailTransportConfig = ResendMailTransportConfig;

/**
 * Build the mail transport.
 *
 * Resend is the only transport. The credentials come from the Worker env
 * passed in by the queue consumer, so importing this module never validates
 * them (the build and prerender have no secrets).
 */
export function createMailTransport(
  config: MailTransportConfig
): IMailTransport {
  return new ResendMailTransport(config);
}

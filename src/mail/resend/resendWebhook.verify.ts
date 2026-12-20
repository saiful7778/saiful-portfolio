import { getApiMessages } from "#/constant/apiMessage";

import { MailError } from "../mail.error";
import { getResendClient } from "./resendClient";
import type { ResendWebhookEvent } from "./resendWebhook.types";

const SIGNATURE_HEADERS = {
  id: "svix-id",
  timestamp: "svix-timestamp",
  signature: "svix-signature",
} as const;

/**
 * Verify a Resend webhook signature and return the parsed event.
 *
 * The signature is a plain HMAC over `id.timestamp.payload` with the webhook's
 * signing secret, which Resend's SDK exposes as `webhooks.verify`. The API key
 * is only needed to construct that client, never to check the signature.
 *
 * Every failure — missing secret, missing headers, bad signature, stale
 * timestamp, malformed JSON — is reported as a {@link MailError} carrying a 4xx
 * status, so the route returns a permanent failure and Resend stops retrying.
 */
export function verifyResendWebhook(
  headers: Headers,
  payload: string,
  webhookSecret: string | undefined
): ResendWebhookEvent {
  if (!webhookSecret) {
    throw new MailError(
      getApiMessages().GENERAL.RESEND.SECRET_NOT_FOUND,
      "MAIL_WEBHOOK_UNAUTHORIZED",
      404
    );
  }

  const id = headers.get(SIGNATURE_HEADERS.id);
  const timestamp = headers.get(SIGNATURE_HEADERS.timestamp);
  const signature = headers.get(SIGNATURE_HEADERS.signature);

  if (!id || !timestamp || !signature) {
    throw new MailError(
      getApiMessages().GENERAL.RESEND.BAD_REQUEST,
      "MAIL_WEBHOOK_UNAUTHORIZED",
      401,
      { missingHeaders: true }
    );
  }

  try {
    // The signature is checked before the payload is parsed, so decoding the
    // JSON here cannot run untrusted data through `JSON.parse` early.
    return getResendClient().webhooks.verify({
      payload,
      headers: { id, timestamp, signature },
      webhookSecret,
    });
  } catch (error) {
    throw new MailError(
      getApiMessages().GENERAL.RESEND.BAD_REQUEST,
      "MAIL_WEBHOOK_UNAUTHORIZED",
      401,
      { reason: error instanceof Error ? error.message : "Unknown error" }
    );
  }
}

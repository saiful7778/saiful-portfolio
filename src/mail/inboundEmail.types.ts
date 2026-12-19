/**
 * Inbound mail payload, modelled on Resend's receiving webhook.
 *
 * Resend is the only mail provider, so this shape doubles as the webhook
 * contract.
 */
export interface InboundEmailAttachment {
  id: string;
  filename: string | null;
  size: number;
  content_type: string;
  content_id: string | null;
  content_disposition: string | null;
}

export interface InboundEmailPayload {
  object: "email";
  id: string;
  to: Array<string>;
  from: string;
  created_at: string;
  subject: string;
  bcc: Array<string> | null;
  cc: Array<string> | null;
  reply_to: Array<string> | null;
  received_for: Array<string>;
  html: string | null;
  text: string | null;
  headers: Record<string, string> | null;
  message_id: string;
  raw?: { download_url: string; expires_at: string } | null;
  attachments: Array<InboundEmailAttachment>;
}

export interface InboundEmailResult {
  success: boolean;
  emailId?: string;
  threadId?: string;
  error?: string;
}

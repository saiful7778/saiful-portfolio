import { and, eq, gte, sql } from "drizzle-orm";

import { PERSONAL_GMAIL } from "#/constant";
import type { DatabaseType } from "#/db/clients/drizzle-client";
import { ContactSubmissionTable, ContactSubmitterTable } from "#/db/schemas";
import type { InsertContactSubmission } from "#/db/schemas";
import { env } from "#/lib/env";
import {
  expectedTurnstileHostnames,
  isTrustedTurnstileResult,
} from "#/lib/turnstile";
import type { TurnstileVerifyResult } from "#/lib/turnstile";
import type { MailService } from "#/mail/services/mail.service";

import {
  CONTACT_SUBMISSION_LIMITS,
  CONTACT_TURNSTILE_ACTION,
} from "../contact.schema";
import type { ContactSubmissionCreateType } from "../contact.schema";

/** Bots are recorded, never rejected: a silent accept teaches them nothing. */
export type BotVerdict = { isBot: false } | { isBot: true; reason: string };

export interface CreateContactSubmissionParams {
  database: DatabaseType;
  mail: MailService;
  input: ContactSubmissionCreateType;
  /** Request context worth keeping for later abuse review. */
  requestMeta?: {
    ip?: string | undefined;
    userAgent?: string | undefined;
  };
}

export interface CreatedContactSubmission {
  submissionId: string;
  submitterId: string;
  isBot: boolean;
  /** True when the confirmation mail was queued. Not fatal when false. */
  confirmationQueued: boolean;
}

export class ContactSubmissionError extends Error {
  constructor(
    message: string,
    public readonly code:
      | "RATE_LIMITED"
      | "DUPLICATE"
      | "TURNSTILE_FAILED"
      | "TURNSTILE_UNAVAILABLE"
  ) {
    super(message);
    this.name = "ContactSubmissionError";
  }
}

/**
 * Missing signals mean "cannot tell", so only positive evidence flags a bot.
 *
 * The honeypot is conclusive. A form submitted faster than a human could read
 * it is treated as a bot too, but only when the timestamp is present and
 * plausible: a clock skew or a future value must not accuse a real visitor.
 */
export function detectBot(
  input: ContactSubmissionCreateType,
  now: number = Date.now()
): BotVerdict {
  if (input.website && input.website.trim().length > 0) {
    return { isBot: true, reason: "honeypot_filled" };
  }

  if (typeof input.startedAt === "number") {
    const elapsed = now - input.startedAt;

    // A negative elapsed time means a bogus or clock-skewed timestamp.
    if (elapsed >= 0 && elapsed < CONTACT_SUBMISSION_LIMITS.minFillMs) {
      return { isBot: true, reason: "submitted_too_fast" };
    }
  }

  return { isBot: false };
}

/**
 * Verify a Turnstile token.
 *
 * Returns `undefined` when disabled in development or when no secret is
 * configured, meaning the check could not run and the caller must decide how
 * much to trust the submission.
 */
async function verifyTurnstile(
  token: string | undefined,
  secret: string | undefined,
  ip: string | undefined
): Promise<boolean | undefined> {
  if (env.ENVIRONMENT === "development") return undefined;
  if (!secret) return undefined;

  if (!token) return false;

  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    { method: "POST", body, signal: AbortSignal.timeout(10_000) }
  );

  if (!response.ok) {
    throw new ContactSubmissionError(
      "Could not verify the captcha. Please try again.",
      "TURNSTILE_UNAVAILABLE"
    );
  }

  const result = await response.json<TurnstileVerifyResult>();

  return isTrustedTurnstileResult(
    result,
    CONTACT_TURNSTILE_ACTION,
    new Set(expectedTurnstileHostnames([env.VITE_SITE_URL], false))
  );
}

/** Find the submitter by email, creating them on first contact. */
async function upsertSubmitter(
  database: DatabaseType,
  input: ContactSubmissionCreateType
): Promise<string> {
  const email = input.email.trim().toLowerCase();

  const [existing] = await database
    .select({ id: ContactSubmitterTable.id })
    .from(ContactSubmitterTable)
    .where(eq(ContactSubmitterTable.email, email))
    .limit(1);

  if (existing) {
    // Keep the profile current without touching past submissions: those carry
    // their own view of what was sent.
    await database
      .update(ContactSubmitterTable)
      .set({ name: input.name, phone: input.phone })
      .where(eq(ContactSubmitterTable.id, existing.id));

    return existing.id;
  }

  const [created] = await database
    .insert(ContactSubmitterTable)
    .values({ name: input.name, email, phone: input.phone })
    .onConflictDoUpdate({
      target: ContactSubmitterTable.email,
      // Lost a race with a concurrent insert for the same address.
      set: { name: input.name, phone: input.phone },
    })
    .returning({ id: ContactSubmitterTable.id });

  if (!created) {
    throw new ContactSubmissionError(
      "Could not record the contact details.",
      "DUPLICATE"
    );
  }

  return created.id;
}

/**
 * Reject a message identical to one this person just sent.
 *
 * Protects against double-clicks and refresh-resubmits, which otherwise mail
 * the team twice for one question.
 */
async function assertNotDuplicate(
  database: DatabaseType,
  submitterId: string,
  message: string
): Promise<void> {
  const since = new Date(
    Date.now() - CONTACT_SUBMISSION_LIMITS.duplicateWindowMs
  );

  const [recent] = await database
    .select({ id: ContactSubmissionTable.id })
    .from(ContactSubmissionTable)
    .where(
      and(
        eq(ContactSubmissionTable.submitterId, submitterId),
        eq(ContactSubmissionTable.message, message),
        gte(ContactSubmissionTable.createdAt, since)
      )
    )
    .limit(1);

  if (recent) {
    throw new ContactSubmissionError(
      "We already received this message. Please wait for our reply.",
      "DUPLICATE"
    );
  }
}

/** Cap how much one person can send, independent of message content. */
async function assertWithinRateLimit(
  database: DatabaseType,
  submitterId: string
): Promise<void> {
  const since = new Date(Date.now() - 60 * 60 * 1000);

  const [row] = await database
    .select({ count: sql<number>`count(*)` })
    .from(ContactSubmissionTable)
    .where(
      and(
        eq(ContactSubmissionTable.submitterId, submitterId),
        gte(ContactSubmissionTable.createdAt, since)
      )
    );

  if (Number(row?.count ?? 0) >= CONTACT_SUBMISSION_LIMITS.maxPerHour) {
    throw new ContactSubmissionError(
      "You have sent several messages recently. Please wait for our reply.",
      "RATE_LIMITED"
    );
  }
}

/**
 * Store a contact form submission and acknowledge it by mail.
 *
 * Order matters: the bot verdict is decided before any write, so a flagged
 * submission is still stored (for review and to avoid tipping off the sender)
 * but never triggers a confirmation mail or a team alert.
 *
 * A failed confirmation mail is not an error. The submission is already safe,
 * and failing the request would make the visitor resend a message we stored.
 */
export async function createContactSubmission({
  database,
  mail,
  input,
  requestMeta,
}: CreateContactSubmissionParams): Promise<CreatedContactSubmission> {
  const verdict = detectBot(input);

  // Only genuine visitors are challenged: a flagged submission was never going
  // to produce mail, so spending a captcha call on it is pointless.
  if (!verdict.isBot) {
    const turnstile = await verifyTurnstile(
      input.turnstileToken,
      env.TURNSTILE_SECRET_KEY,
      requestMeta?.ip
    );

    if (turnstile === false) {
      throw new ContactSubmissionError(
        "Captcha verification failed. Please try again.",
        "TURNSTILE_FAILED"
      );
    }
  }

  const submitterId = await upsertSubmitter(database, input);

  // Rate limiting applies to humans only: a bot flood is already neutralised
  // by the bot flag, and rejecting it would tell the sender it was detected.
  if (!verdict.isBot) {
    await assertWithinRateLimit(database, submitterId);
    await assertNotDuplicate(database, submitterId, input.message);
  }

  const values = {
    submitterId,
    subject: input.subject,
    message: input.message,
    isBot: verdict.isBot,
    botReason: verdict.isBot ? verdict.reason : null,
    metadata: {
      ...(requestMeta?.ip ? { ip: requestMeta.ip } : {}),
      ...(requestMeta?.userAgent ? { userAgent: requestMeta.userAgent } : {}),
    },
  } satisfies Omit<InsertContactSubmission, "id" | "createdAt" | "updatedAt">;

  const [submission] = await database
    .insert(ContactSubmissionTable)
    .values(values)
    .returning({ id: ContactSubmissionTable.id });

  if (!submission) {
    throw new ContactSubmissionError(
      "Could not save your message. Please try again.",
      "DUPLICATE"
    );
  }

  let confirmationQueued = false;

  if (!verdict.isBot) {
    // Owner alert first: even if the visitor's confirmation fails, the message
    // still reaches the inbox that answers it.
    await mail.sendContactAlertMail({
      to: PERSONAL_GMAIL,
      replyTo: input.email,
      name: input.name,
      email: input.email,
      phone: input.phone || undefined,
      subject: input.subject,
      message: input.message,
    });

    const result = await mail.sendContactReceivedMail({
      to: input.email,
      name: input.name,
      subject: input.subject,
      message: input.message,
      replyWindowHours: 24,
    });

    confirmationQueued = result.success;
  }

  return {
    submissionId: submission.id,
    submitterId,
    isBot: verdict.isBot,
    confirmationQueued,
  };
}

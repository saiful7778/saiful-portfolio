import { asc, eq } from "drizzle-orm";

import type { DatabaseType } from "#/db/clients/drizzle-client";
import {
  ContactSubmissionReplyTable,
  ContactSubmissionTable,
} from "#/db/schemas";
import type { EmailDirectionEnumType } from "#/db/schemas/enums/zod-db-enums";

import { linkSubmissionThread } from "./linkSubmissionThread";

export interface RecordSubmissionReplyParams {
  submissionId: string;
  /** Mail carrying this reply. Omit for a reply with no stored email. */
  emailId?: string | undefined;
  direction: EmailDirectionEnumType;
  /** Teammate who wrote an outbound reply. */
  authorUserId?: string | undefined;
  body?: string | undefined;
  /**
   * Thread the reply landed in. Set for outbound replies so the submission is
   * linked to its conversation on the first answer. Inbound replies resolve
   * their thread from the mail headers, so they pass nothing.
   */
  threadId?: string | undefined;
}

/**
 * Append one message to a submission's conversation.
 *
 * `emailId` is unique, so a replayed Resend webhook or a retried queue job is a
 * no-op rather than a duplicate reply. Returns whether a row was written.
 *
 * An outbound reply also links the submission to its thread and marks it
 * `replied`, because that is the first moment a conversation exists.
 */
export async function recordSubmissionReply(
  database: DatabaseType,
  params: RecordSubmissionReplyParams
): Promise<boolean> {
  if (params.threadId) {
    await linkSubmissionThread(database, {
      submissionId: params.submissionId,
      threadId: params.threadId,
    });
  }

  const inserted = await database
    .insert(ContactSubmissionReplyTable)
    .values({
      submissionId: params.submissionId,
      emailId: params.emailId,
      direction: params.direction,
      authorUserId: params.authorUserId,
      body: params.body,
    })
    .onConflictDoNothing({
      target: ContactSubmissionReplyTable.emailId,
    })
    .returning({ id: ContactSubmissionReplyTable.id });

  return inserted.length > 0;
}

/** Find the submission a reply mail belongs to, via its thread. */
export async function findSubmissionIdByThreadId(
  database: DatabaseType,
  threadId: string
): Promise<string | undefined> {
  const [row] = await database
    .select({ id: ContactSubmissionTable.id })
    .from(ContactSubmissionTable)
    .where(eq(ContactSubmissionTable.threadId, threadId))
    .limit(1);

  return row?.id;
}

/** Read a submission's conversation, oldest first. */
export async function listSubmissionReplies(
  database: DatabaseType,
  submissionId: string
) {
  return database
    .select()
    .from(ContactSubmissionReplyTable)
    .where(eq(ContactSubmissionReplyTable.submissionId, submissionId))
    .orderBy(asc(ContactSubmissionReplyTable.createdAt));
}

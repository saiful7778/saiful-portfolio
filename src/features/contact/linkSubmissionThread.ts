import { and, eq, isNull, ne } from "drizzle-orm";

import type { DatabaseType } from "#/db/clients/drizzle-client";
import { ContactSubmissionTable } from "#/db/schemas";
import type { ContactSubmissionStatusEnumType } from "#/db/schemas/enums/zod-db-enums";

export interface LinkSubmissionThreadParams {
  /** Submission the reply belongs to. */
  submissionId: string;
  /** Thread the reply landed in. */
  threadId: string;
  /**
   * Status to move the submission to. Defaults to `replied`, which is what a
   * support reply means. Pass `null` to leave the status untouched.
   */
  status?: ContactSubmissionStatusEnumType | null;
}

/**
 * Bind a contact submission to the mail thread created for its first support
 * reply, and record that we answered.
 *
 * The contact form itself sends no thread-able mail, so `threadId` is empty
 * until this runs. Linking only happens once: a later reply on the same thread
 * must not overwrite it.
 *
 * The status is tracked separately so a repeat reply can still move an
 * `in_review` submission to `replied`, while a `closed` one stays closed — a
 * customer writing again should not silently reopen a finished conversation.
 *
 * Returns whether the submission was linked by this call.
 */
export async function linkSubmissionThread(
  database: DatabaseType,
  params: LinkSubmissionThreadParams
): Promise<boolean> {
  const linked = await database
    .update(ContactSubmissionTable)
    .set({ threadId: params.threadId })
    .where(
      and(
        eq(ContactSubmissionTable.id, params.submissionId),
        isNull(ContactSubmissionTable.threadId)
      )
    )
    .returning({ id: ContactSubmissionTable.id });

  const nextStatus = params.status === undefined ? "replied" : params.status;

  if (nextStatus) {
    await database
      .update(ContactSubmissionTable)
      .set({ status: nextStatus })
      .where(
        and(
          eq(ContactSubmissionTable.id, params.submissionId),
          ne(ContactSubmissionTable.status, "closed")
        )
      );
  }

  return linked.length > 0;
}

import { implement, ORPCError } from "@orpc/server";
import { and, asc, desc, eq } from "drizzle-orm";
import type { SQL } from "drizzle-orm";

import { getApiMessages } from "#/constant/apiMessage";
import type { DatabaseType } from "#/db/clients/drizzle-client";
import {
  ContactSubmissionReplyTable,
  ContactSubmissionTable,
  ContactSubmitterTable,
  UserTable,
} from "#/db/schemas";
import { buildPaginateOptions, buildPaginationMeta } from "#/db/utils";
import { env } from "#/lib/env";
import { mail } from "#/lib/mail.server";
import {
  authMiddleware,
  userPermissionMiddleware,
} from "#/oRPC/middleware/auth.middleware";
import { errorMiddleware } from "#/oRPC/middleware/error.middleware";
import type { ORPCContext } from "#/types/orpc.types";
import { apiResponse } from "#/utils/apiResponse";

import { recordSubmissionReply } from "../recordSubmissionReply";
import { contactSubmissionContract } from "./contactSubmission.contract";
import {
  ContactSubmissionError,
  createContactSubmission,
} from "./contactSubmission.create";

export const contactSubmissionImpl = implement(contactSubmissionContract)
  .$context<ORPCContext>()
  .use(authMiddleware)
  .use(errorMiddleware);

export const contactSubmissionPublicImpl = implement(contactSubmissionContract)
  .$context<ORPCContext>()
  .use(errorMiddleware);

/** Map a domain failure onto the HTTP status and message the form shows. */
function toOrpcError(error: unknown): never {
  if (error instanceof ContactSubmissionError) {
    const status =
      error.code === "RATE_LIMITED" || error.code === "DUPLICATE" ? 429 : 400;

    throw new ORPCError(status === 429 ? "TOO_MANY_REQUESTS" : "BAD_REQUEST", {
      status,
      message: error.message,
    });
  }

  throw error;
}

async function loadSubmission(database: DatabaseType, submissionId: string) {
  const [submission] = await database
    .select({
      id: ContactSubmissionTable.id,
      subject: ContactSubmissionTable.subject,
      message: ContactSubmissionTable.message,
      status: ContactSubmissionTable.status,
      isBot: ContactSubmissionTable.isBot,
      botReason: ContactSubmissionTable.botReason,
      createdAt: ContactSubmissionTable.createdAt,
      updatedAt: ContactSubmissionTable.updatedAt,
      threadId: ContactSubmissionTable.threadId,
      submitterId: ContactSubmitterTable.id,
      email: ContactSubmitterTable.email,
      name: ContactSubmitterTable.name,
      phone: ContactSubmitterTable.phone,
    })
    .from(ContactSubmissionTable)
    .innerJoin(
      ContactSubmitterTable,
      eq(ContactSubmitterTable.id, ContactSubmissionTable.submitterId)
    )
    .where(eq(ContactSubmissionTable.id, submissionId))
    .limit(1);

  if (!submission) {
    throw new ORPCError("NOT_FOUND", {
      status: 404,
      message: getApiMessages().CONTACT_SUBMISSION.NOT_FOUND,
    });
  }

  return submission;
}

export const createSubmissionProcedure =
  contactSubmissionPublicImpl.create.handler(async ({ context, input }) => {
    const forwardedFor = context.reqHeaders.get("cf-connecting-ip");
    const userAgent = context.reqHeaders.get("user-agent") ?? undefined;

    try {
      const result = await createContactSubmission({
        database: context.db,
        mail,
        input,
        requestMeta: {
          ip: forwardedFor ?? undefined,
          userAgent,
        },
      });

      return apiResponse(getApiMessages().CONTACT_SUBMISSION.CREATED, {
        confirmationQueued: result.confirmationQueued,
      });
    } catch (error) {
      toOrpcError(error);
    }
  });

export const listSubmissionProcedure = contactSubmissionImpl.list
  .use(
    userPermissionMiddleware([
      {
        level: "system",
        resource: "contact_submission",
        action: "manage",
      },
      { level: "system", resource: "contact_submission", action: "list" },
    ])
  )
  .handler(async ({ context, input }) => {
    const { where, orderBy, limit, offset, page } = buildPaginateOptions(
      {
        subject: ContactSubmissionTable.subject,
        status: ContactSubmissionTable.status,
        isBot: ContactSubmissionTable.isBot,
        createdAt: ContactSubmissionTable.createdAt,
      },
      input
    );

    const conditions: Array<SQL> = [];

    if (where) conditions.push(where);

    const submissionWhere =
      conditions.length > 0 ? and(...conditions) : undefined;

    const [totalCount, rows] = await Promise.all([
      context.db.$count(ContactSubmissionTable, submissionWhere),
      context.db
        .select({
          id: ContactSubmissionTable.id,
          subject: ContactSubmissionTable.subject,
          status: ContactSubmissionTable.status,
          isBot: ContactSubmissionTable.isBot,
          createdAt: ContactSubmissionTable.createdAt,
          threadId: ContactSubmissionTable.threadId,
          submitterId: ContactSubmitterTable.id,
          submitterName: ContactSubmitterTable.name,
          submitterEmail: ContactSubmitterTable.email,
          submitterPhone: ContactSubmitterTable.phone,
        })
        .from(ContactSubmissionTable)
        .innerJoin(
          ContactSubmitterTable,
          eq(ContactSubmitterTable.id, ContactSubmissionTable.submitterId)
        )
        .where(submissionWhere)
        .orderBy(
          input.orderField ? orderBy : desc(ContactSubmissionTable.createdAt)
        )
        .offset(offset)
        .limit(limit),
    ]);

    return apiResponse(getApiMessages().CONTACT_SUBMISSION.LIST, {
      meta: buildPaginationMeta(totalCount, rows.length, page, limit),
      data: rows.map((row) => ({
        id: row.id,
        subject: row.subject,
        status: row.status,
        isBot: row.isBot,
        createdAt: row.createdAt,
        threadId: row.threadId,
        submitter: {
          id: row.submitterId,
          name: row.submitterName,
          email: row.submitterEmail,
          phone: row.submitterPhone,
        },
      })),
    });
  });

export const submissionDetailsProcedure = contactSubmissionImpl.details
  .use(
    userPermissionMiddleware([
      {
        level: "system",
        resource: "contact_submission",
        action: "manage",
      },
      { level: "system", resource: "contact_submission", action: "read" },
    ])
  )
  .handler(async ({ context, input }) => {
    const row = await loadSubmission(context.db, input.submissionId);

    const replies = await context.db
      .select({
        id: ContactSubmissionReplyTable.id,
        direction: ContactSubmissionReplyTable.direction,
        body: ContactSubmissionReplyTable.body,
        createdAt: ContactSubmissionReplyTable.createdAt,
        authorName: UserTable.name,
      })
      .from(ContactSubmissionReplyTable)
      .leftJoin(
        UserTable,
        eq(UserTable.id, ContactSubmissionReplyTable.authorUserId)
      )
      .where(eq(ContactSubmissionReplyTable.submissionId, row.id))
      .orderBy(asc(ContactSubmissionReplyTable.createdAt));

    return apiResponse(getApiMessages().CONTACT_SUBMISSION.DETAILS, {
      submission: {
        id: row.id,
        subject: row.subject,
        message: row.message,
        status: row.status,
        isBot: row.isBot,
        botReason: row.botReason,
        createdAt: row.createdAt,
        updatedAt: row.updatedAt,
        threadId: row.threadId,
        submitter: {
          id: row.submitterId,
          name: row.name,
          email: row.email,
          phone: row.phone,
        },
      },
      replies,
    });
  });

export const replyToSubmissionProcedure = contactSubmissionImpl.reply
  .use(
    userPermissionMiddleware([
      { level: "system", resource: "contact_submission", action: "update" },
    ])
  )
  .handler(async ({ context, input }) => {
    const submission = await loadSubmission(context.db, input.submissionId);

    const result = await mail.sendMail(
      {
        from: `${env.VITE_SUPPORT_MAIL}`,
        to: submission.email,
        subject: input.subject,
        text: input.text,
        html: input.html,
        threadId: submission.threadId ?? undefined,
        sentBy: context.user.id,
      },
      false
    );

    if (!result.success || !result.emailId || !result.threadId) {
      throw new ORPCError("INTERNAL_SERVER_ERROR", {
        status: 502,
        message:
          result.error ?? getApiMessages().CONTACT_SUBMISSION.REPLY_FAILED,
      });
    }

    await recordSubmissionReply(context.db, {
      submissionId: submission.id,
      emailId: result.emailId,
      direction: "outbound",
      authorUserId: context.user.id,
      body: input.text,
      threadId: result.threadId,
    });

    const [updated] = await context.db
      .select({
        id: ContactSubmissionTable.id,
        threadId: ContactSubmissionTable.threadId,
        status: ContactSubmissionTable.status,
      })
      .from(ContactSubmissionTable)
      .where(eq(ContactSubmissionTable.id, submission.id));

    if (!updated) {
      throw new ORPCError("INTERNAL_SERVER_ERROR", {
        status: 500,
        message: getApiMessages().CONTACT_SUBMISSION.NOT_FOUND,
      });
    }

    return apiResponse(getApiMessages().CONTACT_SUBMISSION.REPLY_SENT, {
      emailId: result.emailId,
      threadId: result.threadId,
      submission: updated,
    });
  });

export const updateSubmissionStatusProcedure =
  contactSubmissionImpl.updateStatus
    .use(
      userPermissionMiddleware([
        { level: "system", resource: "contact_submission", action: "update" },
      ])
    )
    .handler(async ({ context, input }) => {
      const submission = await loadSubmission(context.db, input.submissionId);

      await context.db
        .update(ContactSubmissionTable)
        .set({ status: input.status })
        .where(eq(ContactSubmissionTable.id, submission.id));

      return apiResponse(getApiMessages().CONTACT_SUBMISSION.STATUS_UPDATED, {
        id: submission.id,
        status: input.status,
      });
    });

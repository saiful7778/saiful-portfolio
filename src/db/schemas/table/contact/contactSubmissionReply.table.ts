import { relations } from "drizzle-orm";
import {
  foreignKey,
  index,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import z from "zod";

import { db_created_at, db_id } from "#/db/utils/db-utils";

import { EmailDirectionEnum } from "../../enums/db-enums";
import { EmailTable } from "../email/email.table";
import { UserTable } from "../user";
import { ContactSubmissionTable } from "./contactSubmission.table";

/**
 * One message in a contact submission's conversation.
 *
 * `inbound` is the customer replying; `outbound` is a teammate answering them.
 * Every reply is also a row in `emails` via `emailId`, which stays the source
 * of truth for delivery state — this table is the submission-scoped view of the
 * conversation, so an inbox can page replies without walking mail threads.
 *
 * Rows are append-only.
 */
export const ContactSubmissionReplyTable = sqliteTable(
  "contact_submission_replies",
  {
    id: db_id,

    submissionId: text("submission_id").notNull(),
    // The mail carrying this reply. Unique, so a replayed webhook or a retried
    // job cannot record the same message twice.
    emailId: text("email_id"),

    direction: EmailDirectionEnum("direction").notNull(),
    // Teammate who wrote an outbound reply; null for the customer's own mail.
    authorUserId: text("author_user_id"),

    body: text("body"),

    createdAt: db_created_at,
  },
  (table) => [
    foreignKey({
      name: "contactSubmissionReply_submissionId_fkey",
      columns: [table.submissionId],
      foreignColumns: [ContactSubmissionTable.id],
    }).onDelete("cascade"),
    foreignKey({
      name: "contactSubmissionReply_emailId_fkey",
      columns: [table.emailId],
      foreignColumns: [EmailTable.id],
    }).onDelete("set null"),
    foreignKey({
      name: "contactSubmissionReply_authorUserId_fkey",
      columns: [table.authorUserId],
      foreignColumns: [UserTable.id],
    }).onDelete("set null"),
    uniqueIndex("contactSubmissionReply_emailId_key").on(table.emailId),
    index("contactSubmissionReply_submissionId_idx").on(table.submissionId),
    index("contactSubmissionReply_authorUserId_idx").on(table.authorUserId),
    index("contactSubmissionReply_createdAt_idx").on(table.createdAt),
  ]
);

export const ContactSubmissionReplyRelations = relations(
  ContactSubmissionReplyTable,
  ({ one }) => ({
    submission: one(ContactSubmissionTable, {
      fields: [ContactSubmissionReplyTable.submissionId],
      references: [ContactSubmissionTable.id],
      relationName: "ContactSubmissionReplyToSubmission",
    }),
    author: one(UserTable, {
      fields: [ContactSubmissionReplyTable.authorUserId],
      references: [UserTable.id],
      relationName: "ContactSubmissionReplyToAuthor",
    }),
    email: one(EmailTable, {
      fields: [ContactSubmissionReplyTable.emailId],
      references: [EmailTable.id],
      relationName: "ContactSubmissionReplyToEmail",
    }),
  })
);

export const insertContactSubmissionReplySchema = createInsertSchema(
  ContactSubmissionReplyTable,
  {
    submissionId: z.uuid(),
    emailId: z.uuid().nullish(),
    authorUserId: z.uuid().nullish(),
  }
).omit({ id: true, createdAt: true });
export const selectContactSubmissionReplySchema = createSelectSchema(
  ContactSubmissionReplyTable,
  {
    id: z.uuid(),
    submissionId: z.uuid(),
    emailId: z.uuid().nullish(),
    authorUserId: z.uuid().nullish(),
  }
);

export type ContactSubmissionReplyDataModel =
  typeof ContactSubmissionReplyTable.$inferSelect;
export type InsertContactSubmissionReply = z.infer<
  typeof insertContactSubmissionReplySchema
>;
export type SelectContactSubmissionReply = z.infer<
  typeof selectContactSubmissionReplySchema
>;

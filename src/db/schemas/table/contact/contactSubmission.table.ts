import { relations } from "drizzle-orm";
import {
  foreignKey,
  index,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";
import {
  createInsertSchema,
  createSelectSchema,
  createUpdateSchema,
} from "drizzle-zod";
import z from "zod";

import {
  db_bool,
  db_created_at,
  db_id,
  db_updated_at,
} from "#/db/utils/db-utils";

import { ContactSubmissionStatusEnum } from "../../enums/db-enums";
import { EmailThreadTable } from "../email/emailThread.table";
import { ContactSubmissionReplyTable } from "./contactSubmissionReply.table";
import { ContactSubmitterTable } from "./contactSubmitter.table";

export const ContactSubmissionTable = sqliteTable(
  "contact_submissions",
  {
    id: db_id,

    submitterId: text("submitter_id").notNull(),

    threadId: text("thread_id"),

    subject: text("subject").notNull(),
    message: text("message").notNull(),

    status: ContactSubmissionStatusEnum("status").notNull().default("new"),

    // Bot protection
    isBot: db_bool("is_bot").notNull().default(false),
    botReason: text("bot_reason"),

    // Request context used for spam decisions (ip, userAgent, turnstile score)
    metadata: text("metadata", { mode: "json" }).$type<
      Record<string, unknown>
    >(),

    createdAt: db_created_at,
    updatedAt: db_updated_at,
  },
  (table) => [
    foreignKey({
      name: "contactSubmission_submitterId_fkey",
      columns: [table.submitterId],
      foreignColumns: [ContactSubmitterTable.id],
    }).onDelete("cascade"),
    foreignKey({
      name: "contactSubmission_threadId_fkey",
      columns: [table.threadId],
      foreignColumns: [EmailThreadTable.id],
    }).onDelete("set null"),
    uniqueIndex("contactSubmission_threadId_key").on(table.threadId),
    index("contactSubmission_submitterId_idx").on(table.submitterId),
    index("contactSubmission_status_idx").on(table.status),
    index("contactSubmission_isBot_idx").on(table.isBot),
    index("contactSubmission_createdAt_idx").on(table.createdAt),
  ]
);

export const ContactSubmissionRelations = relations(
  ContactSubmissionTable,
  ({ one, many }) => ({
    submitter: one(ContactSubmitterTable, {
      fields: [ContactSubmissionTable.submitterId],
      references: [ContactSubmitterTable.id],
      relationName: "ContactSubmissionToSubmitter",
    }),
    thread: one(EmailThreadTable, {
      fields: [ContactSubmissionTable.threadId],
      references: [EmailThreadTable.id],
      relationName: "ContactSubmissionToEmailThread",
    }),
    replies: many(ContactSubmissionReplyTable, {
      relationName: "ContactSubmissionReplyToSubmission",
    }),
  })
);

export const insertContactSubmissionSchema = createInsertSchema(
  ContactSubmissionTable,
  {
    submitterId: z.uuid(),
    threadId: z.uuid().nullish(),
  }
).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export const selectContactSubmissionSchema = createSelectSchema(
  ContactSubmissionTable,
  {
    id: z.uuid(),
    submitterId: z.uuid(),
    threadId: z.uuid().nullish(),
  }
);
export const updateContactSubmissionSchema = createUpdateSchema(
  ContactSubmissionTable,
  {
    submitterId: z.uuid().optional(),
    threadId: z.uuid().nullish(),
  }
).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type ContactSubmissionDataModel =
  typeof ContactSubmissionTable.$inferSelect;
export type InsertContactSubmission = z.infer<
  typeof insertContactSubmissionSchema
>;
export type SelectContactSubmission = z.infer<
  typeof selectContactSubmissionSchema
>;
export type UpdateContactSubmission = z.infer<
  typeof updateContactSubmissionSchema
>;

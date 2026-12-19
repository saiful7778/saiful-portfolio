import { relations } from "drizzle-orm";
import { index, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";
import {
  createInsertSchema,
  createSelectSchema,
  createUpdateSchema,
} from "drizzle-zod";
import z from "zod";

import { db_created_at, db_id, db_updated_at } from "#/db/utils/db-utils";

import { ContactSubmissionTable } from "./contactSubmission.table";

export const ContactSubmitterTable = sqliteTable(
  "contact_submitters",
  {
    id: db_id,

    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),

    createdAt: db_created_at,
    updatedAt: db_updated_at,
  },
  (table) => [
    uniqueIndex("contactSubmitter_email_key").on(table.email),
    index("contactSubmitter_phone_idx").on(table.phone),
    index("contactSubmitter_createdAt_idx").on(table.createdAt),
  ]
);

export const ContactSubmitterRelations = relations(
  ContactSubmitterTable,
  ({ many }) => ({
    submissions: many(ContactSubmissionTable, {
      relationName: "ContactSubmissionToSubmitter",
    }),
  })
);

export const insertContactSubmitterSchema = createInsertSchema(
  ContactSubmitterTable,
  {
    email: z.email(),
  }
).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export const selectContactSubmitterSchema = createSelectSchema(
  ContactSubmitterTable,
  {
    id: z.uuid(),
    email: z.email(),
  }
);
export const updateContactSubmitterSchema = createUpdateSchema(
  ContactSubmitterTable,
  {
    email: z.email().nullish(),
  }
).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type ContactSubmitterDataModel =
  typeof ContactSubmitterTable.$inferSelect;
export type InsertContactSubmitter = z.infer<
  typeof insertContactSubmitterSchema
>;
export type SelectContactSubmitter = z.infer<
  typeof selectContactSubmitterSchema
>;
export type UpdateContactSubmitter = z.infer<
  typeof updateContactSubmitterSchema
>;

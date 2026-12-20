import z from "zod";

import { selectContactSubmissionSchema } from "#/db/schemas";
import { ContactSubmissionStatusEnumSchema } from "#/db/schemas/enums/zod-db-enums";
import { apiOutputSchema } from "#/lib/zod-schemas/apiOutputSchema";
import { paginateInputSchema } from "#/lib/zod-schemas/paginateInputSchema";
import { paginateOutputSchema } from "#/lib/zod-schemas/paginateOutputSchema";
import { baseContract } from "#/oRPC/orpc.contract-base";
import type { InferContractRouterType } from "#/types/orpc.types";

import { contactSubmissionCreateSchema } from "../contact.schema";

const tags = ["Contact Submission"] as const;

/**
 * Public: the contact form's submit action.
 *
 * Deliberately returns no submission details and never reveals whether a
 * message was flagged as a bot — both would let a sender probe the checks.
 * `success: true` means "handled", not "a human wrote this".
 */
const createSubmissionContract = baseContract
  .route({
    method: "POST",
    path: "/contact-submissions/create",
    description: "Submit the public contact form",
    tags,
  })
  .input(contactSubmissionCreateSchema)
  .output(
    apiOutputSchema(
      z.object({
        /**
         * Whether the confirmation mail was queued. Bots get `false`, so this
         * is only meaningful to an honest client.
         */
        confirmationQueued: z.boolean(),
      })
    )
  );
export type CreateSubmissionContractType = InferContractRouterType<
  typeof createSubmissionContract
>;

const replyToSubmissionContract = baseContract
  .route({
    method: "POST",
    path: "/contact-submissions/reply",
    description: "Send a support reply and record it on the submission",
    tags,
  })
  .input(
    z.object({
      submissionId: z.uuid(),
      subject: z.string().trim().min(1).max(255),
      text: z.string().trim().min(1),
      html: z.string().optional(),
    })
  )
  .output(
    apiOutputSchema(
      z.object({
        emailId: z.uuid(),
        threadId: z.uuid(),
        submission: selectContactSubmissionSchema.pick({
          id: true,
          threadId: true,
          status: true,
        }),
      })
    )
  );
export type ReplyToSubmissionContractType = InferContractRouterType<
  typeof replyToSubmissionContract
>;

const updateStatusContract = baseContract
  .route({
    method: "POST",
    path: "/contact-submissions/status",
    description: "Move a contact submission to another status",
    tags,
  })
  .input(
    z.object({
      submissionId: z.uuid(),
      status: ContactSubmissionStatusEnumSchema,
    })
  )
  .output(
    apiOutputSchema(
      selectContactSubmissionSchema.pick({ id: true, status: true })
    )
  );
export type UpdateStatusContractType = InferContractRouterType<
  typeof updateStatusContract
>;

/**
 * A submission as the dashboard list shows it.
 *
 * Joined with the submitter rather than reading a copy: name/email/phone live
 * on the submitter, so an inbox row always reflects the current contact.
 */
const submissionListItemSchema = z.object({
  id: z.uuid(),
  subject: z.string(),
  status: ContactSubmissionStatusEnumSchema,
  isBot: z.boolean(),
  createdAt: z.date(),
  threadId: z.uuid().nullable(),
  submitter: z.object({
    id: z.uuid(),
    name: z.string(),
    email: z.email(),
    phone: z.string().nullable(),
  }),
});

const listSubmissionContract = baseContract
  .route({
    method: "GET",
    path: "/contact-submissions/list",
    description: "List contact submissions",
    tags,
  })
  .input(
    paginateInputSchema<typeof selectContactSubmissionSchema>({
      searchFields: ["subject"],
      orderFields: ["createdAt", "status", "subject"],
      filter: z.object({
        // The data table sends multi-select filters as arrays; a single value
        // is still accepted so the API is convenient to call directly.
        status: z
          .union([
            ContactSubmissionStatusEnumSchema,
            z.array(ContactSubmissionStatusEnumSchema),
          ])
          .optional(),
        isBot: z.union([z.boolean(), z.array(z.boolean())]).optional(),
      }),
    })
  )
  .output(apiOutputSchema(paginateOutputSchema(submissionListItemSchema)));
export type ListSubmissionContractType = InferContractRouterType<
  typeof listSubmissionContract
>;

/**
 * One submission with everything needed to answer it: the customer, the body,
 * and the conversation so far.
 */
const submissionDetailsContract = baseContract
  .route({
    method: "GET",
    path: "/contact-submissions/details",
    description: "Get a contact submission with its conversation",
    tags,
  })
  .input(z.object({ submissionId: z.uuid() }))
  .output(
    apiOutputSchema(
      z.object({
        submission: submissionListItemSchema.extend({
          message: z.string(),
          botReason: z.string().nullable(),
          updatedAt: z.date(),
        }),
        replies: z.array(
          z.object({
            id: z.uuid(),
            direction: z.enum(["outbound", "inbound"]),
            body: z.string().nullable(),
            createdAt: z.date(),
            authorName: z.string().nullable(),
          })
        ),
      })
    )
  );
export type SubmissionDetailsContractType = InferContractRouterType<
  typeof submissionDetailsContract
>;

export const contactSubmissionContract = {
  create: createSubmissionContract,
  list: listSubmissionContract,
  details: submissionDetailsContract,
  reply: replyToSubmissionContract,
  updateStatus: updateStatusContract,
};

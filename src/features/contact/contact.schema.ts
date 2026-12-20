import z from "zod";

import { emailField } from "#/lib/zod-schemas/baseZodSchema";

/** Turnstile action for the contact form; siteverify must see the same value. */
export const CONTACT_TURNSTILE_ACTION = "contact";

export const CONTACT_SUBMISSION_LIMITS = {
  subject: { min: 3, max: 200 },
  name: { min: 2, max: 100 },
  phone: { max: 30 },
  message: { min: 10, max: 5000 },
  /** A human needs at least this long to read and fill the form. */
  minFillMs: 2000,
  /** Same person sending the same message again inside this window is a retry. */
  duplicateWindowMs: 10 * 60 * 1000,
  /** Hard ceiling per submitter, so the form cannot be used to flood the inbox. */
  maxPerHour: 5,
} as const;

export const contactSubmissionFormSchema = z.object({
  subject: z
    .string({ error: "Subject is required" })
    .trim()
    .min(
      CONTACT_SUBMISSION_LIMITS.subject.min,
      `Subject must be at least ${CONTACT_SUBMISSION_LIMITS.subject.min} characters`
    )
    .max(
      CONTACT_SUBMISSION_LIMITS.subject.max,
      `Subject must not exceed ${CONTACT_SUBMISSION_LIMITS.subject.max} characters`
    ),
  name: z
    .string({ error: "Name is required" })
    .trim()
    .min(
      CONTACT_SUBMISSION_LIMITS.name.min,
      `Name must be at least ${CONTACT_SUBMISSION_LIMITS.name.min} characters`
    )
    .max(
      CONTACT_SUBMISSION_LIMITS.name.max,
      `Name must not exceed ${CONTACT_SUBMISSION_LIMITS.name.max} characters`
    ),
  email: emailField({ fieldName: "Email" }),
  phone: z
    .string()
    .trim()
    .max(
      CONTACT_SUBMISSION_LIMITS.phone.max,
      `Phone must not exceed ${CONTACT_SUBMISSION_LIMITS.phone.max} characters`
    ),
  message: z
    .string({ error: "Message is required" })
    .trim()
    .min(
      CONTACT_SUBMISSION_LIMITS.message.min,
      `Message must be at least ${CONTACT_SUBMISSION_LIMITS.message.min} characters`
    )
    .max(
      CONTACT_SUBMISSION_LIMITS.message.max,
      `Message must not exceed ${CONTACT_SUBMISSION_LIMITS.message.max} characters`
    ),
});
export type ContactSubmissionFormType = z.infer<
  typeof contactSubmissionFormSchema
>;

export const contactSubmissionCreateSchema = contactSubmissionFormSchema.extend(
  {
    website: z
      .string()
      .max(500)
      .optional()
      .transform((value) => (value ? value : undefined)),
    /** When the form was first shown, as epoch milliseconds. */
    startedAt: z.number().int().positive().optional(),
    /** Cloudflare Turnstile token, verified only when a secret is configured. */
    turnstileToken: z.string().max(2048).optional(),
  }
);
export type ContactSubmissionCreateType = z.infer<
  typeof contactSubmissionCreateSchema
>;

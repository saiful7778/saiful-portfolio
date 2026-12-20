import { faker } from "@faker-js/faker";

import type { DatabaseType } from "../../clients/drizzle-client";
import type {
  ContactSubmissionReplyDataModel,
  ContactSubmitterDataModel,
  UserDataModel,
} from "../../schemas";
import {
  ContactSubmissionReplyTable,
  ContactSubmissionTable,
  ContactSubmitterTable,
} from "../../schemas";
import { insertChunkedReturning } from "../seed-utils";
import { seedConfigs } from "../seed.config";

const SUPPORT_TOPICS = [
  "Question about my invoice",
  "I was charged twice this month",
  "Cannot reset my password",
  "Export is missing rows",
  "Request for a refund",
  "How do I change my plan?",
  "The dashboard will not load",
  "Need help with my account",
] as const;

const CUSTOMER_MESSAGES = [
  "Hello, I ran into a problem today and would appreciate your help sorting it out.",
  "I have tried the steps in the docs twice now and it still does not work.",
  "Could someone take a look and let me know what I am doing wrong?",
  "This is blocking my work, so an update when you have one would be great.",
  "Not urgent, but I would like to understand what happened here.",
] as const;

const AGENT_REPLIES = [
  "Thanks for getting in touch. I have taken a look and passed this to the right team.",
  "Sorry for the trouble. Could you confirm the email address on the account?",
  "I have applied a fix on our side, so it should work now. Please try again.",
] as const;

const CUSTOMER_FOLLOW_UPS = [
  "That worked, thank you for the quick help!",
  "I tried again and it is still happening. Anything else I can check?",
  "Understood, I will keep an eye out and let you know if it recurs.",
] as const;

/**
 * Seed a mix of contact submissions: some untouched, some mid-conversation,
 * some closed, plus a few bot-flagged ones so the dashboard filter has
 * something to filter.
 *
 * Every submission starts with no thread. A conversation only exists once a
 * teammate replies, which is the real lifecycle — the form itself sends no
 * thread-able mail.
 */
export async function seedContactSubmissions(
  db: DatabaseType,
  users: Array<UserDataModel>
): Promise<{
  submitters: Array<ContactSubmitterDataModel>;
  submissions: number;
  replies: Array<ContactSubmissionReplyDataModel>;
}> {
  console.log("🌱 Seeding contact submissions...");

  const target = seedConfigs.targets.contactSubmissions;
  if (target <= 0) {
    console.log("⏭️  Contact submissions disabled, skipping");
    return { submitters: [], submissions: 0, replies: [] };
  }

  // Support agents and admins are the people who answer, so replies are
  // attributed to them.
  const agents = users.filter((user) => user.role === "ADMIN");

  // Fewer submitters than submissions on purpose: a real inbox has repeat
  // contacts, and that is what exercises the submitter dedupe.
  const submitterCount = Math.max(1, Math.ceil(target / 2));
  const submittersData: Array<typeof ContactSubmitterTable.$inferInsert> =
    Array.from({ length: submitterCount }, () => {
      const firstName = faker.person.firstName();
      const lastName = faker.person.lastName();

      return {
        // Lowercased to match what the live endpoint stores.
        email: faker.internet.email({ firstName, lastName }).toLowerCase(),
        name: `${firstName} ${lastName}`,
        phone: faker.datatype.boolean(0.6) ? faker.phone.number() : null,
      };
    });

  const submitters = await insertChunkedReturning(submittersData, (chunk) =>
    db.insert(ContactSubmitterTable).values(chunk).returning()
  );

  const submissionsData = Array.from({ length: target }, (_, index) => {
    const submitter = faker.helpers.arrayElement(submitters);

    // Roughly one in eight is spam, which is enough to make the bot filter
    // meaningful without drowning the inbox.
    const isBot = faker.datatype.boolean(0.12);

    return {
      submitterId: submitter.id,
      subject: isBot
        ? faker.lorem.sentence(4)
        : faker.helpers.arrayElement(SUPPORT_TOPICS),
      message: isBot
        ? faker.lorem.paragraph()
        : faker.helpers.arrayElement(CUSTOMER_MESSAGES),
      status: isBot ? ("closed" as const) : statusFor(index),
      isBot,
      botReason: isBot
        ? faker.helpers.arrayElement(["honeypot_filled", "submitted_too_fast"])
        : null,
      metadata: {
        ip: faker.internet.ipv4(),
        userAgent: faker.internet.userAgent(),
      },
      createdAt: faker.date.recent({ days: 30 }),
    };
  });

  const submissions = await insertChunkedReturning(submissionsData, (chunk) =>
    db.insert(ContactSubmissionTable).values(chunk).returning()
  );

  // Only answered submissions get a conversation.
  const answered = submissions.filter(
    (submission) =>
      !submission.isBot &&
      (submission.status === "replied" || submission.status === "closed")
  );

  const repliesData: Array<typeof ContactSubmissionReplyTable.$inferInsert> =
    [];

  for (const submission of answered) {
    const agent = agents.length > 0 ? faker.helpers.arrayElement(agents) : null;

    repliesData.push({
      submissionId: submission.id,
      direction: "outbound",
      authorUserId: agent?.id ?? null,
      body: faker.helpers.arrayElement(AGENT_REPLIES),
      createdAt: new Date(submission.createdAt.getTime() + 60 * 60 * 1000),
    });

    // Closed ones usually got a customer answer back.
    if (submission.status === "closed") {
      repliesData.push({
        submissionId: submission.id,
        direction: "inbound",
        authorUserId: null,
        body: faker.helpers.arrayElement(CUSTOMER_FOLLOW_UPS),
        createdAt: new Date(
          submission.createdAt.getTime() + 2 * 60 * 60 * 1000
        ),
      });
    }
  }

  const replies = await insertChunkedReturning(repliesData, (chunk) =>
    db.insert(ContactSubmissionReplyTable).values(chunk).returning()
  );

  console.log(
    `✅ ${submissions.length} Contact submissions seeded (${replies.length} replies)`
  );

  return { submitters, submissions: submissions.length, replies };
}

/** Mostly new, some in progress, some resolved. */
function statusFor(index: number) {
  const bucket = index % 10;

  if (bucket < 5) return "new" as const;
  if (bucket < 7) return "in_review" as const;
  if (bucket < 9) return "replied" as const;
  return "closed" as const;
}

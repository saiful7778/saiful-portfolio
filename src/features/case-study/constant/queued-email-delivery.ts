import mailQueueAnim from "#/assets/lottie/mail-queue.json";

import type { CaseStudyDetailsType } from "../caseStudy.schema";

export const queuedEmailDelivery: CaseStudyDetailsType = {
  slug: "queued-email-delivery",
  lottieIconData: mailQueueAnim,
  title: "Reliable Email Delivery with Background Queues",
  summary:
    "Moving email delivery out of the HTTP request path into a background queue with retries, backoff and failure visibility.",
  category: "Backend Architecture",
  categoryId: "backend-architecture",
  caseStudyType: "Engineering exploration",
  featured: true,
  technologies: [
    { name: "Node.js", slug: "nodedotjs" },
    { name: "Redis", slug: "redis" },
    { name: "BullMQ", slug: "redbull" },
    { name: "TypeScript", slug: "typescript" },
  ],
  relatedProjects: [],
  tldr: {
    problem:
      "Sending email synchronously inside an HTTP request makes user-facing actions slow and fragile when the mail provider is slow or unavailable.",
    solution:
      "Enqueue an email job and let a worker send it asynchronously with retries and visible failure handling.",
    decision:
      "Use a background queue with idempotent job design and exponential backoff; treat delivery as at-least-once and design for duplicates.",
    outcome:
      "Faster request responses and a clearer failure model. The system gains operational components that must be monitored.",
  },
  context: [
    "User actions such as signup, password reset or notifications often trigger emails. The simplest implementation sends the email before returning the HTTP response.",
    "This couples user experience to a third-party provider's latency and availability.",
  ],
  problem: [
    "Provider latency slows down the user request.",
    "Transient provider failures can fail the whole request even when the core action succeeded.",
    "Retries inside the request thread risk timeouts and duplicate sends.",
    "Without a queue, failed sends are hard to inspect and replay.",
  ],
  investigation: [
    "Separated the concerns: the web request must record the business action; email delivery is a side effect.",
    "Listed failure modes: provider timeout, 5xx, rate limit, invalid address, template rendering error.",
    "Classified failures: transient (retry) vs permanent (do not retry forever).",
  ],
  requirements: [
    "Do not block the main request on provider latency.",
    "Retry transient failures with backoff.",
    "Make failed jobs visible and inspectable.",
    "Avoid accidental duplicate effects where possible (idempotency key).",
    "Keep job payloads minimal and free of secrets.",
  ],
  proposedArchitecture: {
    intro:
      "The API enqueues a job after the core action commits. A worker consumes jobs and calls the email provider.",
    points: [
      "API: validates action, persists business data, enqueues job, returns response.",
      "Queue: stores job payload + attempts + timing.",
      "Worker: renders/sends email, reports success/failure.",
      "Dead-letter/failed set: holds exhausted jobs for inspection.",
    ],
  },
  implementation: [
    {
      type: "code",
      title: "Queue producer and worker",
      intro:
        "The HTTP handler returns after enqueuing. The worker owns retries.",
      language: "ts",
      code: `// producer (inside request handler)
await emailQueue.add("password-reset", {
  to: user.email,
  template: "password-reset",
  userId: user.id,
  tokenId: token.id, // reference, not the raw secret in logs
}, {
  attempts: 5,
  backoff: { type: "exponential", delay: 5000 },
  removeOnComplete: 1000,
  removeOnFail: 5000,
});

// worker
new Worker("email", async (job) => {
  await mailer.sendTemplate(job.data);
}, { connection });`,
    },
    {
      type: "list",
      title: "Operational details",
      items: [
        "Use an idempotency key (e.g. tokenId/eventId) to reduce duplicate sends on retries.",
        "Classify permanent errors (invalid recipient) to avoid useless retries.",
        "Store only references to sensitive data; never log secrets.",
        "Expose queue depth, failed count and job age as metrics/logs.",
        "Run workers with graceful shutdown so in-flight jobs can finish or be re-queued.",
      ],
    },
  ],
  decisions: [
    {
      type: "decision",
      title: "Key decisions",
      decisions: [
        {
          title: "Asynchronous delivery",
          chosen: "Background queue + worker.",
          why: "Removes provider latency/availability from the request path.",
          alternatives:
            "Synchronous send; fire-and-forget without persistence; third-party transactional email webhook only.",
          advantages: ["Fast responses", "Retry control", "Failure visibility"],
          disadvantages: [
            "More infrastructure",
            "Eventual delivery",
            "Needs monitoring",
          ],
          tradeoff:
            "Better reliability and UX at the cost of operational complexity.",
        },
        {
          title: "At-least-once with idempotency",
          chosen: "Retry on transient failure; design for duplicates.",
          why: "Exactly-once delivery is not realistic across process/provider boundaries.",
          tradeoff:
            "Possible duplicate emails in edge cases, but no silent loss from a single transient failure.",
        },
      ],
    },
  ],
  verification: [
    "Enqueue a job and confirm worker sends it.",
    "Simulate provider timeout and confirm retry with backoff.",
    "Force permanent failure and confirm job lands in failed set with visible error.",
    "Restart worker mid-job and confirm job is retried/recovered per queue semantics.",
  ],
  outcome: [
    "The request path becomes independent from mail provider latency.",
    "Failures become inspectable jobs instead of invisible request-side errors.",
  ],
  limitations: [
    "Delivery is eventual, not immediate.",
    "Duplicates are possible without careful idempotency.",
    "Requires Redis/worker process monitoring.",
  ],
  futureImprovements: [
    "Add dead-letter alerting and a replay tool.",
    "Add provider fallback for critical emails.",
    "Track delivery/open events via provider webhooks when needed.",
  ],
  takeaways: [
    "Side effects that depend on third parties should not block core user actions.",
    "Retry design must classify transient vs permanent failures.",
    "At-least-once is practical; design for duplicates instead of promising exactly-once.",
  ],
  relatedCaseStudies: [
    "reliable-background-processing",
    "redis-pubsub-notifications",
  ],
};

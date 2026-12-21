import jobQueueAnim from "#/assets/lottie/job-queue.json";

import type { CaseStudy } from "./types";

export const reliableBackgroundProcessing: CaseStudy = {
  slug: "reliable-background-processing",
  lottieIconData: jobQueueAnim,
  title: "Designing Reliable Background Job Processing",
  summary:
    "A system-design view of background jobs: retries, idempotency, dead-letter handling and observability for asynchronous work.",
  category: "System Design",
  categoryId: "system-design",
  caseStudyType: "System design",
  technologies: [
    { name: "Node.js", slug: "nodedotjs" },
    { name: "Redis", slug: "redis" },
    { name: "BullMQ", slug: "redbull" },
    { name: "TypeScript", slug: "typescript" },
  ],
  relatedProjects: [],
  tldr: {
    problem:
      "Background jobs fail in partial, delayed and duplicate ways that are easy to ignore until they damage user trust.",
    solution:
      "Design jobs around explicit lifecycle states, retry policy, idempotency and observable failure handling.",
    decision:
      "Prefer at-least-once execution with idempotent handlers over fragile exactly-once promises.",
    outcome:
      "A practical framework for making async work predictable. The article is a design exploration, not a claim of a single deployed queue platform.",
  },
  context: [
    "Many product features depend on asynchronous work: emails, file processing, notifications, report generation, webhooks. These tasks outlive the HTTP request that triggered them.",
    "Reliability comes from explicit design, not from 'just add a queue'.",
  ],
  problem: [
    "Workers crash, providers time out, jobs run twice, payloads become invalid, and queues grow silently.",
    "Without lifecycle rules, failures are either lost or retried forever.",
  ],
  investigation: [
    "Defined job lifecycle: queued -> active -> completed/failed/retrying/dead-letter.",
    "Classified failures: transient vs permanent.",
    "Identified duplicate-risk points: retries, worker restarts, duplicate producer events.",
  ],
  requirements: [
    "Jobs survive process restarts.",
    "Transient failures retry with bounded backoff.",
    "Permanent failures stop retrying and become inspectable.",
    "Handlers tolerate duplicate execution where possible.",
    "Operators can see queue depth, age and failures.",
  ],
  proposedArchitecture: {
    intro:
      "A producer enqueues small payloads. Workers execute handlers. Failed jobs move to a dead-letter or failed set after bounded retries.",
    points: [
      "Producer: emits job with stable id/idempotency key.",
      "Queue: persistence, delay/retry scheduling.",
      "Worker: idempotent handler, timeout, structured logs.",
      "DLQ/failed set: inspection and manual replay.",
    ],
  },
  implementation: [
    {
      type: "list",
      title: "Reliability rules",
      items: [
        "Keep payloads small; store large data in DB/object storage and pass references.",
        "Set job timeout and retry limit.",
        "Use exponential backoff with jitter for transient failures.",
        "Make handlers idempotent: check if the effect already happened.",
        "Record attempt count, last error and timestamps.",
        "Use graceful shutdown: stop taking new jobs, finish or release current job.",
      ],
    },
    {
      type: "code",
      title: "Idempotent handler shape",
      language: "ts",
      code: `async function handle(job: Job) {
  const key = job.data.idempotencyKey;
  if (await alreadyProcessed(key)) return; // safe duplicate

  await doSideEffect(job.data);          // e.g. send email / generate file
  await markProcessed(key);
}`,
    },
  ],
  decisions: [
    {
      type: "decision",
      title: "Key decisions",
      decisions: [
        {
          title: "At-least-once over exactly-once",
          chosen: "At-least-once execution + idempotent handlers.",
          why: "Distributed retries/restarts make duplicates realistic; idempotency is controllable.",
          tradeoff:
            "Handlers must be designed carefully, but the system is honest about failure modes.",
        },
        {
          title: "Bounded retries + dead-letter",
          chosen:
            "Retry transient errors; stop and surface permanent/exhausted failures.",
          why: "Infinite retries hide broken jobs and can amplify outages.",
          tradeoff: "Needs operator attention, but prevents silent queues.",
        },
      ],
    },
  ],
  verification: [
    "Simulate handler timeout and confirm retry/backoff.",
    "Run the same job twice and confirm idempotent behavior.",
    "Force permanent failure and confirm it lands in failed/DLQ.",
    "Kill worker mid-job and confirm recovery behavior.",
  ],
  outcome: [
    "The result is a set of design rules for background processing that can be applied to emails, media jobs or webhooks.",
    "It is intentionally presented as a system-design exploration, not as a claim that every rule was deployed in one production system.",
  ],
  limitations: [
    "Idempotency can be hard for external side effects.",
    "Queues add infrastructure and monitoring cost.",
    "Ordering and concurrency require explicit choices.",
  ],
  futureImprovements: [
    "Add queue metrics and alerts.",
    "Add replay tooling with safeguards.",
    "Use workflow orchestration for multi-step jobs.",
  ],
  takeaways: [
    "A queue is a starting point; reliability is in the handler contract.",
    "Design for retries and duplicates from day one.",
    "Make failures visible and bounded.",
  ],
};

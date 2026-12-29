import pubsubAnim from "#/assets/lottie/pubsub.json";

import type { CaseStudyDetailsType } from "../caseStudy.schema";

export const redisPubsubNotifications: CaseStudyDetailsType = {
  slug: "redis-pubsub-notifications",
  lottieIconData: pubsubAnim,
  title: "Decoupling Notification Delivery with Redis Pub/Sub",
  summary:
    "Using Redis Pub/Sub as a lightweight event channel so application components can trigger notifications without direct coupling.",
  category: "Event-driven Architecture",
  categoryId: "event-driven-architecture",
  caseStudyType: "Engineering exploration",
  featured: false,
  technologies: [
    { name: "Node.js", slug: "nodedotjs" },
    { name: "Redis", slug: "redis" },
    { name: "TypeScript", slug: "typescript" },
  ],
  relatedProjects: [],
  tldr: {
    problem:
      "Direct, in-process notification calls couple features together and make delivery harder to evolve.",
    solution:
      "Publish domain events to Redis channels and let a notification subscriber handle delivery concerns separately.",
    decision:
      "Use Redis Pub/Sub for simple, low-latency fan-out where occasional message loss is acceptable; choose a durable stream/queue when delivery guarantees matter.",
    outcome:
      "Clearer boundaries between business actions and notification side effects, with an explicit at-most-once delivery trade-off.",
  },
  context: [
    "Applications often need to notify users after an action: a message arrives, a job finishes, a status changes. The naive implementation calls the notification code directly inside the same request path.",
    "That works at first, but it ties unrelated concerns together and makes it harder to change notification behavior without touching core flows.",
  ],
  problem: [
    "Direct calls make the producer know too much about notification transport (email, push, in-app).",
    "Adding more consumers (analytics, audit, realtime gateway) turns one feature into a web of synchronous calls.",
    "Failures in notification delivery can affect the main request when they are not isolated.",
  ],
  investigation: [
    "Identified the boundary: the business action only needs to state that something happened; delivery is a separate concern.",
    "Mapped the minimum event payload: event type, entity id, actor, timestamp, and minimal data needed by consumers.",
    "Evaluated delivery semantics: Pub/Sub gives fast fan-out but no persistence for offline subscribers.",
  ],
  requirements: [
    "Producer should emit an event without knowing all consumers.",
    "Notification handling should be isolated from the main request path where practical.",
    "Event payloads must be small and explicit.",
    "The system must make delivery semantics clear (at-most-once).",
  ],
  proposedArchitecture: {
    intro:
      "Producers publish an event to a named Redis channel. One or more subscribers receive it and perform side effects.",
    points: [
      "Producer: application service publishes `notification:event` with a JSON payload.",
      "Redis channel: transport for the event.",
      "Subscriber: notification worker validates payload and dispatches to the right channel (in-app, email, etc.).",
      "Database: stores durable notification records when the product needs history/read state.",
    ],
  },
  implementation: [
    {
      type: "code",
      title: "Publish / subscribe shape",
      intro:
        "The producer publishes a small event. The subscriber owns delivery logic.",
      language: "ts",
      code: `// publisher
await redis.publish("notifications", JSON.stringify({
  type: "message.received",
  userId,
  entityId: message.id,
  at: new Date().toISOString(),
}));

// subscriber
await sub.subscribe("notifications", async (raw) => {
  const event = JSON.parse(raw);
  if (event.type === "message.received") {
    await createInAppNotification(event);
  }
});`,
    },
    {
      type: "list",
      title: "Practical handling",
      items: [
        "Validate event shape before acting on it.",
        "Keep handlers idempotent where possible (use entity/event IDs).",
        "Log failures with event context; do not crash the whole subscriber on one bad payload.",
        "If the product needs notification history, persist it in a database; do not rely on Pub/Sub as storage.",
      ],
    },
    {
      type: "callout",
      title: "Delivery semantics",
      body: "Redis Pub/Sub is at-most-once. If a subscriber is disconnected when an event is published, it will miss the event. For important events that must not be lost, Redis Streams or a durable queue is a better fit.",
      tone: "warning",
    },
  ],
  decisions: [
    {
      type: "decision",
      title: "Key decisions",
      decisions: [
        {
          title: "Pub/Sub for simple fan-out",
          chosen: "Redis Pub/Sub.",
          why: "Low latency and simple mental model for non-critical real-time triggers.",
          alternatives: "Direct calls; Redis Streams; RabbitMQ/SQS/BullMQ.",
          advantages: [
            "Decouples producer/consumer",
            "Simple to add consumers",
            "Low latency",
          ],
          disadvantages: [
            "No persistence",
            "No replay",
            "At-most-once delivery",
          ],
          tradeoff: "Simplicity and speed over delivery guarantees.",
        },
        {
          title: "Store durable notification state separately",
          chosen: "Database record for user-visible notifications.",
          why: "Users need to see notifications after reconnect; Pub/Sub cannot provide that.",
          tradeoff: "More components, but correct product behavior.",
        },
      ],
    },
  ],
  verification: [
    "Publish a test event and confirm the subscriber handles it.",
    "Disconnect subscriber, publish, reconnect: confirm the missed-event behavior is understood.",
    "Send malformed payloads and confirm the subscriber logs and continues.",
  ],
  outcome: [
    "The producer no longer calls notification delivery directly. Notification logic can evolve behind a clear event boundary.",
    "This pattern suits lightweight triggers; it does not guarantee delivery.",
  ],
  limitations: [
    "No delivery guarantee for offline subscribers.",
    "No built-in replay/backlog.",
    "Channel naming and payload versioning need discipline as the system grows.",
  ],
  futureImprovements: [
    "Move critical events to Redis Streams or a durable queue.",
    "Add schema/version fields to event payloads.",
    "Add metrics for publish/consume counts and handler failures.",
  ],
  takeaways: [
    "Event boundaries reduce coupling, but delivery semantics decide the right transport.",
    "Use Pub/Sub for lightweight triggers; use durable systems for events that must not be lost.",
  ],
  relatedCaseStudies: ["redis-websocket-scaling", "queued-email-delivery"],
};

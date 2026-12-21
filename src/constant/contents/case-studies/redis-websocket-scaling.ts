import wsRedisAnim from "#/assets/lottie/ws-redis.json";

import type { CaseStudy } from "./types";

export const redisWebsocketScaling: CaseStudy = {
  slug: "redis-websocket-scaling",
  lottieIconData: wsRedisAnim,
  title: "Scaling WebSocket Communication with Redis",
  summary:
    "How to broadcast real-time events across multiple Socket.IO server instances using a Redis adapter, and what trade-offs come with it.",
  category: "Real-time Systems",
  categoryId: "real-time-systems",
  caseStudyType: "Engineering exploration",
  technologies: [
    { name: "Node.js", slug: "nodedotjs" },
    { name: "Socket.IO", slug: "socketdotio" },
    { name: "Redis", slug: "redis" },
    { name: "TypeScript", slug: "typescript" },
  ],
  relatedProjects: [],
  tldr: {
    problem:
      "A single Socket.IO server can only broadcast to connections it owns. With multiple instances behind a load balancer, users connected to different instances never see each other's events.",
    solution:
      "Add a Redis-backed Socket.IO adapter so instances publish and subscribe to broadcast events through Redis Pub/Sub.",
    decision:
      "Use the Redis adapter for cross-instance event propagation and keep persistent message data in a database, not in Redis Pub/Sub.",
    outcome:
      "The architecture supports horizontal scaling of real-time communication. Sticky sessions and Redis availability become operational requirements to plan for.",
  },
  context: [
    "Real-time features like chat, presence and live notifications rely on long-lived WebSocket connections. In a typical Node.js setup, Socket.IO manages those connections in memory on a single process.",
    "This works well for one instance. The problem appears when the application needs more than one instance for availability or load, which is a normal next step for a growing application.",
  ],
  problem: [
    "Each Socket.IO server only knows about the sockets connected to it. If user A is connected to instance 1 and user B to instance 2, an event emitted on instance 1 never reaches user B.",
    "Rooms and broadcasts are process-local by default. Horizontal scaling breaks real-time delivery unless instances share a propagation channel.",
    "The failure is silent from the server's perspective: emits succeed locally, but part of the audience misses the event.",
  ],
  investigation: [
    "Mapped the event flow: client emits -> server receives -> server broadcasts to a room -> only local sockets receive it.",
    "Identified the boundary: the in-memory adapter is the limit. Scaling the app tier creates isolated event islands.",
    "Confirmed two separate concerns: real-time event propagation (who should receive this now) and message persistence (what happened, for history/replay). Mixing them leads to fragile designs.",
  ],
  requirements: [
    "Broadcast a room event to all connected clients, regardless of which app instance holds the connection.",
    "Keep the Socket.IO programming model familiar for application code.",
    "Avoid turning the transport into the source of truth for message history.",
    "Accept and document operational dependencies (Redis, sticky sessions).",
  ],
  proposedArchitecture: {
    intro:
      "Each Socket.IO instance connects to Redis through the adapter. Local emits are published to Redis; other instances receive them and deliver to their local sockets.",
    diagram: "websocket-redis",
    points: [
      "Client <-> Load balancer (sticky sessions) <-> Socket.IO instances.",
      "Socket.IO Redis adapter on each instance (pub/sub client pair).",
      "Redis as the propagation bus, not as message storage.",
      "Database as the source of truth for persistent chat/message data when needed.",
    ],
  },
  implementation: [
    {
      type: "code",
      title: "Adapter wiring",
      intro:
        "The adapter is attached to the Socket.IO server. Application emit code stays the same.",
      language: "ts",
      code: `import { createAdapter } from "@socket.io/redis-adapter";
import { createClient } from "redis";

const pubClient = createClient({ url: process.env.REDIS_URL });
const subClient = pubClient.duplicate();
await Promise.all([pubClient.connect(), subClient.connect()]);

io.adapter(createAdapter(pubClient, subClient));

// Application code remains unchanged:
io.to(roomId).emit("message:new", payload);`,
    },
    {
      type: "list",
      title: "Connection and room handling",
      items: [
        "Authenticate the socket during handshake (token/session) before joining rooms.",
        "Join rooms that map to application boundaries (e.g. conversation:{id}).",
        "Persist the message through the application service before or alongside the emit, depending on consistency needs.",
        "Handle disconnect/reconnect on the client; re-join rooms on reconnect.",
        "Keep event payloads small and serializable; avoid sending large blobs over the socket.",
      ],
    },
    {
      type: "callout",
      title: "Sticky sessions",
      body: "Socket.IO uses HTTP long-polling before upgrading to WebSocket in many configurations. The load balancer must route a client's polling requests to the same instance (sticky sessions), or the handshake can fail. The Redis adapter solves event propagation across instances; it does not remove the sticky-session requirement for the transport handshake.",
      tone: "note",
    },
  ],
  decisions: [
    {
      type: "decision",
      title: "Key decisions",
      decisions: [
        {
          title: "Redis adapter for propagation",
          chosen: "Socket.IO Redis adapter (Pub/Sub).",
          why: "It integrates directly with Socket.IO's adapter interface, so application code does not change.",
          alternatives:
            "Custom NATS/Kafka fan-out; a single Socket.IO node; managed real-time service.",
          advantages: [
            "Minimal code change",
            "Well-known Socket.IO pattern",
            "Horizontal broadcast works",
          ],
          disadvantages: [
            "Redis becomes a runtime dependency",
            "Pub/Sub is at-most-once",
            "Extra operational component",
          ],
          tradeoff:
            "Simple propagation at the cost of an extra dependency and no delivery guarantee from Pub/Sub alone.",
        },
        {
          title: "Separate propagation from persistence",
          chosen:
            "Persist messages in the database; use Redis only to fan out the live event.",
          why: "Pub/Sub does not store messages. Persistence is needed for history, reconnect catch-up and audits.",
          alternatives:
            "Rely on Pub/Sub only; store history in Redis streams/lists.",
          tradeoff:
            "Two systems to coordinate, but clear responsibilities and recoverable history.",
        },
      ],
    },
  ],
  verification: [
    "Run two app instances behind a load balancer locally (or in containers).",
    "Connect two clients to different instances and confirm both receive the same room event.",
    "Restart one instance and confirm the other continues serving and broadcasting.",
    "Simulate Redis unavailability to observe failure mode and confirm the app surfaces errors clearly.",
  ],
  outcome: [
    "The design removes the single-instance broadcast limit by propagating events through Redis.",
    "The result is an architecture that can scale horizontally for real-time delivery, with explicit operational dependencies: sticky sessions, Redis availability, and a database for durable history.",
  ],
  limitations: [
    "Redis Pub/Sub is at-most-once; offline subscribers miss events.",
    "Adapter propagation does not guarantee ordering across all failure modes.",
    "Sticky sessions are still required for the Socket.IO handshake.",
    "This does not by itself solve presence, message durability, or exactly-once delivery.",
  ],
  futureImprovements: [
    "Use Redis Streams or a durable broker when missed-event recovery matters.",
    "Add presence/heartbeat and reconnect catch-up based on message IDs.",
    "Add metrics for connected sockets, emit latency and adapter errors.",
    "Load-test with realistic connection counts before claiming capacity.",
  ],
  takeaways: [
    "Real-time scaling is a propagation problem, not just a deployment problem.",
    "Keep transport, propagation and persistence as separate responsibilities.",
    "Document the failure modes of Pub/Sub before relying on it for important events.",
  ],
  relatedCaseStudies: ["redis-pubsub-notifications"],
};

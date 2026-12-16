import { bullets } from "./md";

export const GROWTH: Array<string> = [
  "Complex backend systems, database performance (query plans and profiling) and concurrency.",
  "Reliable asynchronous processing at scale, and message brokers such as Kafka or RabbitMQ.",
  "Distributed systems and microservices, when a real requirement justifies them.",
  "Production operations: release management, staging and rollbacks, tracing and OpenTelemetry.",
  "End-to-end and contract testing.",
  "Production RAG systems. I understand the concept but have not deployed one.",
  "Team-level technical leadership and mentoring.",
  "Consistency: finishing projects, keeping habits and documenting what I learn.",
];

export function growthsMd() {
  return `### Where I am growing\n\n${bullets(GROWTH)}\n`;
}

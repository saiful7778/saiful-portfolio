import nodesAnim from "#/assets/lottie/nodes.json";

import type { ProjectDetailsType } from "../project.schema";

export const expressDiFramework: ProjectDetailsType = {
  slug: "express-di-framework",
  lottieIconData: nodesAnim,
  kind: "personal",
  kindLabel: "Personal project",
  title: "A NestJS-style framework on Express",
  summary:
    "A backend framework I built to understand how dependency injection, decorators, DTO validation and API documentation fit together.",
  status: "Used in the dashboard project",
  role: "Author",
  engagement: "Self-directed",
  featured: true,
  stack: [
    { name: "TypeScript", slug: "typescript" },
    { name: "Express.js", slug: "express" },
    "TSyringe",
    { name: "Zod", slug: "zod" },
    { name: "OpenAPI", slug: "openapiinitiative" },
  ],
  context:
    "I have used NestJS, and I like to understand how my tools work internally. Building a small framework was the most direct way to learn how framework-level architecture is put together.",
  problem:
    "Explore how a structured, NestJS-like backend can be built on top of Express, with a consistent way to validate input and document the API.",
  approach: [
    "Dependency injection with TSyringe, so classes receive their dependencies instead of creating them.",
    "Decorator-style patterns for declaring routes and controllers.",
    "My own DTO approach based on Zod schemas, used for both validation and types.",
    "Automatic OpenAPI documentation generated from those schemas.",
  ],
  decisions: [
    {
      title: "Zod schemas as the single source of truth",
      body: "One schema describes the request shape, validates incoming data, provides the TypeScript type and feeds the OpenAPI document.",
      tradeoff:
        "Less duplication and fewer mismatches between code and docs; the framework depends heavily on Zod.",
    },
    {
      title: "Build versus adopt",
      body: "My default for new production work is an established, tested framework unless the project has a reason to do otherwise. This project is where I learned why those frameworks are designed the way they are.",
    },
  ],
  delivery: [
    "Used for the backend applications in the business data dashboard project.",
  ],
  reflection: [
    "A self-built framework is code I must maintain and others must learn. The learning value was high; for new client work I weigh it against established options.",
  ],
  notPublished: "No public repository is linked yet.",
  relatedCaseStudies: ["reliable-background-processing"],
  features: [
    "Dependency injection container integration with TSyringe.",
    "Decorator-based controller and route declaration.",
    "Zod-based DTO validation and type inference.",
    "OpenAPI document generation from schemas.",
  ],
  responsibilities: [
    "Designed and implemented the framework as a learning and internal tooling project.",
  ],
  architecture: [
    "Express.js base with DI container, decorator metadata, request validation pipeline and OpenAPI generator.",
  ],
  implementation: [
    "Used reflect-metadata and decorators for route registration; Zod schemas drive validation and docs.",
  ],
  challenges: [
    "Balancing learning value with maintainability; avoiding over-engineering beyond what the project needed.",
  ],
  outcome: [
    "Used in the dashboard project's backend services; clarified how NestJS-style frameworks are structured.",
  ],
  futureImprovements: [
    "Add tests around the request pipeline and publish a small public example if useful.",
  ],
};

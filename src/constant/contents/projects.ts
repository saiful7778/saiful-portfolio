import * as msg from "#paraglide/messages";

import dashboardAnim from "#/assets/lottie/dashboard.json";
import nodesAnim from "#/assets/lottie/nodes.json";

import { bullets } from "./md";
import type { TechStackItem } from "./tech-stacks";

export type Decision = { title: string; body: string; tradeoff?: string };

export type Project = {
  slug: string;
  lottieIconData: object;
  kind: "client" | "personal" | "experiment" | "product" | "open-source";
  kindLabel: string;
  title: string;
  summary: string;
  status: string;
  role: string;
  engagement: string;
  featured: boolean;
  stack: Array<TechStackItem>;
  context: string;
  problem: string;
  approach: Array<string>;
  decisions: Array<Decision>;
  delivery: Array<string>;
  reflection: Array<string>;
  notPublished: string;
  // optional extended fields
  period?: string;
  liveUrl?: string;
  sourceUrl?: string;
  relatedCaseStudies?: Array<string>;
  features?: Array<string>;
  responsibilities?: Array<string>;
  architecture?: Array<string>;
  implementation?: Array<string>;
  challenges?: Array<string>;
  outcome?: Array<string>;
  futureImprovements?: Array<string>;
  coverImage?: string;
};

export const PROJECTS: Array<Project> = [
  {
    slug: "business-data-dashboard",
    lottieIconData: dashboardAnim,
    kind: "client",
    kindLabel: "Client project",
    title: "Business data dashboard for a US company",
    summary:
      "A dashboard for managing company data, designed and delivered end to end for the owner and founder of a Georgia-based company.",
    status: "Delivered",
    role: "Sole developer: requirements, architecture, database, frontend, backend, authentication, deployment",
    engagement: "Project-based contract, working directly with the founder",
    featured: true,
    stack: [
      { name: "React", slug: "react" },
      { name: "Vite", slug: "vite" },
      { name: "TanStack Router", slug: "tanstack" },
      { name: "TanStack Query", slug: "tanstack" },
      { name: "TanStack Table", slug: "tanstack" },
      { name: "Express.js", slug: "express" },
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "Prisma", slug: "prisma" },
      "gRPC",
      { name: "Docker", slug: "docker" },
      { name: "Caddy", slug: "caddy" },
      { name: "GitHub Actions", slug: "githubactions" },
      { name: "GHCR", slug: "github" },
      { name: "Turborepo", slug: "turborepo" },
      { name: "pnpm", slug: "pnpm" },
    ],
    context:
      "The company owner needed software to manage the company’s data. I was the only developer and spoke with the founder directly, so there was no layer between the business need and the engineering work.",
    problem:
      "Turn the founder’s operational needs into a working dashboard, keep adjusting it as requirements became clearer, and run it reliably on infrastructure the company could afford.",
    approach: [
      "Requirements: I talked with the founder, wrote down the workflows, and handled each requested adjustment as the product took shape.",
      "Data model: I designed the PostgreSQL schema and its ERD, and accessed it through Prisma.",
      "Architecture: I chose the technologies and split the code into a monorepo (Turborepo and pnpm workspaces) with three applications: frontend, backend and authentication backend.",
      "Build: I implemented all three applications and the communication between the backend and the authentication service.",
      "Delivery: I containerised everything, set up CI/CD, deployed to a VPS, and iterated on client feedback.",
    ],
    decisions: [
      {
        title: "Client-side rendering for the frontend",
        body: "The frontend is React with Vite, TanStack Router, TanStack Query and TanStack Table. It is an authenticated dashboard with no meaningful need for server-side rendering, so I chose CSR instead of adopting SSR by default.",
        tradeoff:
          "Simpler to build and host as static files; not suitable if public, search-indexed pages were required.",
      },
      {
        title: "A custom Express-based backend framework",
        body: "The backend uses my own NestJS-style framework on Express: dependency injection, decorators, Zod-based DTOs and generated OpenAPI documentation.",
        tradeoff:
          "Gave me full control and a consistent API structure; it is also code that I must maintain and that others must learn. See the separate case study.",
      },
      {
        title: "A separate authentication backend connected with gRPC",
        body: "Authentication runs as its own Express.js application in the monorepo, and the main backend talks to it over gRPC. I did this on purpose to learn service-to-service communication and microservice-style boundaries.",
        tradeoff:
          "The requirements did not strictly need this split. A modular monolith would also have worked, with fewer moving parts to deploy and debug. This was a learning experiment, not evidence of running a large microservices system.",
      },
      {
        title: "Caddy in front of everything",
        body: "A Caddy-based frontend container serves the static files and reverse-proxies requests to the backend and the authentication backend.",
        tradeoff:
          "One public entry point and simple configuration; the proxy becomes a single place that must be kept correct.",
      },
    ],
    delivery: [
      "Each application is containerised. Backends run on Node Alpine images, and PostgreSQL runs in Docker. Docker Compose runs the services on the VPS.",
      "GitHub Actions builds Docker images when code is merged into the main branch, pushes them to GitHub Container Registry (GHCR), connects to the VPS and runs the latest images.",
      "The system is deployed to a VPS.",
    ],
    reflection: [
      "The project did not start with a separate staging environment. I would add one earlier next time, and I have since explored Cloudflare environment configuration (staging in wrangler.jsonc) as one way to do it.",
      "I would question the authentication split sooner and start from a modular monolith unless a concrete requirement called for a separate service.",
    ],
    notPublished:
      "The client name, screenshots, usage numbers and business outcomes are not published here. Client names and metrics can be discussed in an interview where appropriate.",
    relatedCaseStudies: [
      "self-hosted-observability",
      "reliable-background-processing",
    ],
    features: [
      "Authenticated dashboard for managing company data.",
      "Structured data tables and CRUD workflows for operational records.",
      "Separate authentication service for sign-in and identity boundaries.",
      "Containerized deployment with automated build and release pipeline.",
    ],
    responsibilities: [
      "Gathered requirements directly with the founder and translated them into workflows.",
      "Designed the PostgreSQL data model and ERD.",
      "Built the React frontend, main backend and authentication backend.",
      "Implemented service-to-service communication and deployment infrastructure.",
    ],
    architecture: [
      "Monorepo with three applications: frontend, main backend, authentication backend.",
      "PostgreSQL with Prisma ORM for data access.",
      "gRPC for internal service communication between backend and auth service.",
      "Caddy as reverse proxy; Docker Compose on a Linux VPS; GitHub Actions + GHCR for CI/CD.",
    ],
    implementation: [
      "Custom NestJS-style Express framework with DI, decorators, Zod DTOs and OpenAPI generation.",
      "TanStack Router/Query/Table for the dashboard UI and data workflows.",
      "Dockerized services (Node Alpine) with environment-based configuration.",
      "CI pipeline builds images on merge to main, pushes to GHCR, and deploys to VPS.",
    ],
    challenges: [
      "Requirements evolved through direct founder feedback, so the data model and UI had to adapt without losing clarity.",
      "Running a separate auth service added operational overhead compared with a modular monolith.",
      "Deploying multiple services on a VPS required careful proxy, env and container coordination.",
    ],
    outcome: [
      "Delivered a working dashboard used by the client for managing company data.",
      "The project established an end-to-end delivery workflow: requirements, schema, implementation, deployment and iteration.",
    ],
    futureImprovements: [
      "Add a staging environment earlier in the delivery lifecycle.",
      "Evaluate whether the auth split should remain separate or be folded into a modular monolith for simpler operations.",
      "Add stronger automated test coverage around critical workflows.",
    ],
  },
  {
    slug: "express-di-framework",
    lottieIconData: nodesAnim,
    kind: "personal",
    kindLabel: "Personal project",
    title: "A NestJS-style framework on Express",
    summary:
      "A backend framework I built to understand how dependency injection, decorators, DTO validation and API documentation fit together.",
    status: "Used in the dashboard project; built mainly for learning",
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
  },
];

export const PROJECT_EXPERIENCES = (): Array<{
  title: string;
  body: string;
}> => [
  {
    title: msg.project_experience_1_title(),
    body: msg.project_experience_1_body(),
  },
  {
    title: msg.project_experience_2_title(),
    body: msg.project_experience_2_body(),
  },
  {
    title: msg.project_experience_3_title(),
    body: msg.project_experience_3_body(),
  },
  {
    title: msg.project_experience_4_title(),
    body: msg.project_experience_4_body(),
  },
  {
    title: msg.project_experience_5_title(),
    body: msg.project_experience_5_body(),
  },
  {
    title: msg.project_experience_6_title(),
    body: msg.project_experience_6_body(),
  },
  {
    title: msg.project_experience_7_title(),
    body: msg.project_experience_7_body(),
  },
];

export function projectExperiencesMd() {
  return `### ${msg.project_experience_title()}\n\n${bullets(PROJECT_EXPERIENCES().map((e) => `${e.title}: ${e.body}`))}\n`;
}

export function projectsMd() {
  const out: Array<string> = ["## Works", ""];
  for (const p of PROJECTS) {
    out.push(
      `### ${p.title}`,
      "",
      `Type: ${p.kindLabel} · Status: ${p.status}`,
      `Role: ${p.role}`,
      `Engagement: ${p.engagement}`,
      `Stack: ${p.stack.map((it) => (typeof it === "string" ? it : it.name)).join(", ")}`,
      "",
      p.summary,
      "",
      `**Context** ${p.context}`,
      "",
      `**Problem** ${p.problem}`,
      "",
      "**Approach**",
      "",
      bullets(p.approach),
      "",
      "**Decisions and trade-offs**",
      "",
      ...p.decisions.map(
        (d) =>
          `- ${d.title}: ${d.body}${d.tradeoff ? ` Trade-off: ${d.tradeoff}` : ""}`
      ),
      "",
      "**Delivery**",
      "",
      bullets(p.delivery),
      "",
      "**Reflection**",
      "",
      bullets(p.reflection),
      "",
      `**Not published**: ${p.notPublished}`,
      ""
    );
  }
  return out.join("\n");
}

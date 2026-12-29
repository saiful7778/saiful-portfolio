import dashboardAnim from "#/assets/lottie/dashboard.json";

import type { ProjectDetailsType } from "../project.schema";

export const businessDataDashboard: ProjectDetailsType = {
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
        "The requirements did not strictly need this split. A modular monolith would also have worked, with fewer moving parts to deploy and debug; I made the split to learn service-to-service communication.",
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
  ],
  reflection: [
    "The project did not start with a separate staging environment. I would add one earlier next time, and I have since explored Cloudflare environment configuration (staging in wrangler.jsonc) as one way to do it.",
    "I would question the authentication split sooner and start from a modular monolith unless a concrete requirement called for a separate service.",
  ],
  notPublished:
    "The client name, screenshots, usage numbers and business outcomes are not published here. I can discuss client names and metrics in an interview.",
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
    "The project gave me a repeatable delivery workflow: requirements, schema, implementation, deployment and iteration.",
  ],
  futureImprovements: [
    "Add a staging environment earlier in the project.",
    "Evaluate whether the auth split should remain separate or be folded into a modular monolith for simpler operations.",
    "Add stronger automated test coverage around critical workflows.",
  ],
};

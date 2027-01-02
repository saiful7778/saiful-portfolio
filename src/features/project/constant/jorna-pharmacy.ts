import screenshot01 from "#/assets/images/jorna_pharmacy/jorna_pharmacy_screenshot_01.webp";
import screenshot02 from "#/assets/images/jorna_pharmacy/jorna_pharmacy_screenshot_02.webp";
import screenshot03 from "#/assets/images/jorna_pharmacy/jorna_pharmacy_screenshot_03.webp";
import pharmacyAnim from "#/assets/lottie/pharmacy.json";

import type { ProjectDetailsType } from "../project.schema";

export const jornaPharmacy: ProjectDetailsType = {
  slug: "jorna-pharmacy",
  lottieIconData: pharmacyAnim,
  kind: "client",
  kindLabel: "Client project",
  title: "Pharmacy management system for Jorna Pharmacy",
  summary:
    "A private operations workspace for a pharmacy: inventory, sales, purchases, customers, suppliers and daily finances in one place.",
  status: "Delivered",
  role: "Sole developer: architecture, database, frontend, backend, authentication, mail pipeline and deployment",
  engagement: "Client project for Jorna Pharmacy",
  featured: true,
  stack: [
    { name: "TanStack Start", slug: "tanstack" },
    { name: "React", slug: "react" },
    { name: "Cloudflare Workers", slug: "cloudflareworkers" },
    { name: "Cloudflare D1", slug: "cloudflare" },
    { name: "Drizzle ORM", slug: "drizzle" },
    { name: "oRPC", slug: "trpc" },
    { name: "Better Auth", slug: "betterauth" },
    { name: "Tailwind CSS", slug: "tailwindcss" },
    { name: "Zod", slug: "zod" },
    { name: "Sentry", slug: "sentry" },
  ],
  context:
    "Jorna Pharmacy needed one system for medicine inventory, sales, purchases, customers, suppliers and daily finances instead of keeping those records in separate places.",
  problem:
    "Build a reliable pharmacy workflow with batch-level stock, customer dues, purchase records and daily cash closings, while keeping invoice numbers unique under concurrent sales and protecting operations with role-based permissions.",
  approach: [
    "Data model: I designed a Drizzle schema on Cloudflare D1 for auth and audit records, roles and permissions, batch-level inventory, sales, purchases, customers, suppliers, expenses and sale closings, with soft deletes and recycle-bin flows on core records.",
    "Inventory: medicines track catalogue details and minimum stock, while purchases create batches with cost price, sell price, expiry date and remaining quantity; sales reference specific purchase batches.",
    "Sales and finance: sales support discounts, paid amounts and customer dues, reserve sequential invoice numbers so concurrent sales never duplicate one, and feed customer payments, expenses and daily or period sale closings.",
    "API and auth: I implemented oRPC contracts, procedures and routers per feature on top of Drizzle, with Better Auth email verification, password reset, session and device tracking, roles and permission checks.",
    "Platform: the app runs on Cloudflare Workers with Queues for transactional email over Gmail SMTP, Sentry and structured logs, rate limiting and security headers, plus separate staging and production deployments through GitHub Actions.",
  ],
  decisions: [
    {
      title: "Cloudflare Workers, D1 and Queues instead of separate servers",
      body: "The app runs as a single TanStack Start worker with D1 for storage, Queues for outbound mail and rate limiting at the edge. This keeps deployment and operations small for a private pharmacy system.",
      tradeoff:
        "The app is tied to Cloudflare's runtime and D1's SQLite model; heavier reporting or multi-region write needs would require revisiting the data layer.",
    },
    {
      title: "Batch-level inventory tied to sales",
      body: "Stock is tracked per purchase batch with cost price, sell price and expiry date, and each sale line references the batch it came from.",
      tradeoff:
        "More joins and workflow rules than a single stock count, but it keeps cost, expiry and remaining quantity accurate per batch.",
    },
    {
      title: "Typed oRPC contracts with permission checks in procedures",
      body: "Each feature defines Zod contracts and oRPC procedures, with authentication and resource/action permission middleware enforced on the server rather than only hiding UI.",
      tradeoff:
        "The API layer is more structured and type-safe, but every feature needs matching contract, procedure, router and permission wiring.",
    },
    {
      title: "Queued transactional email over Gmail SMTP",
      body: "Requests persist email and thread records, enqueue an envelope on Cloudflare Queues, and a queue consumer sends through worker-mailer over Gmail SMTP with retries and monotonic status updates.",
      tradeoff:
        "Delivery is decoupled from requests and failures are visible, but the Gmail account imposes sending limits and depends on an app password.",
    },
    {
      title: "Reserve invoice numbers before saving a sale",
      body: "A sale invoice reservation holds the lowest free sequential number for ten minutes, so two concurrent sales cannot receive the same invoice number.",
      tradeoff:
        "Adds a reservation step and cleanup path, but avoids duplicate invoice numbers without a single global lock.",
    },
  ],
  delivery: [
    "Deployed to Cloudflare Workers with separate production and staging workers, D1 databases and mail queues, and GitHub Actions CI/CD running typecheck, lint, tests and build before deploy.",
    "Staging is seeded with demo users and roles so the system can be reviewed without touching production data; the production seed ships roles and permissions only.",
    "Vitest suites cover jsdom unit tests, Workers runtime tests and Storybook browser tests.",
  ],
  reflection: [
    "Migrations and seeds are run manually rather than in CI. That avoids accidental schema changes during deploy, but I would add a guarded migration step with backups before production releases.",
    "Some schema areas, such as purchase returns and notifications, exist ahead of their UI. I would keep schema changes closer to shipped features unless a migration is already needed.",
    "Gmail SMTP keeps the mail pipeline dependency-free, but for higher volume I would move to a transactional email provider.",
  ],
  notPublished:
    "The owner's production business data is not published. The staging environment runs on seeded demo accounts and roles, and the login details below are for staging only.",
  stagingUrl: "https://web-staging.jorna-pharmacy.workers.dev",
  sourceUrl: "https://github.com/saiful7778/jorna_pharmacy",
  demoAccounts: [
    {
      role: "Super Admin",
      email: "superadmin@mail.com",
      password: "12345678",
    },
    {
      role: "Admin",
      email: "admin@mail.com",
      password: "12345678",
    },
    {
      role: "Employee",
      email: "employee@mail.com",
      password: "12345678",
    },
    {
      role: "User",
      email: "user@mail.com",
      password: "12345678",
    },
  ],
  gallery: [
    {
      src: screenshot01,
      alt: "Jorna Pharmacy overview dashboard showing revenue, collected and outstanding totals, a sales-by-day chart, daily sale summary and payment totals.",
      caption:
        "Overview dashboard with revenue, collected and outstanding KPIs, sales-by-day chart and payment summaries.",
    },
    {
      src: screenshot02,
      alt: "Expenses page showing total expenses, expense entries, top category and a searchable table of expenses by date, amount and category.",
      caption:
        "Expenses ledger with summary cards, date filters and category breakdown.",
    },
    {
      src: screenshot03,
      alt: "Customer Payment Management page showing total sales, total paid and due amount with a table of customer payments linked to sales invoices.",
      caption:
        "Customer payments with sale-linked records and outstanding dues.",
    },
  ],
  relatedCaseStudies: [
    "reliable-background-processing",
    "type-safe-rpc-with-orpc",
    "turnstile-bot-protection",
  ],
  features: [
    "Overview dashboard with sales, purchase and payment summaries, KPIs, quick actions and a sales trend chart.",
    "Medicine catalogue with batch-level stock and alerts for low stock and expired or soon-expiring batches.",
    "Sales tied to purchase batches, with discounts, paid and due amounts, recycle bin and reserved sequential invoice numbers.",
    "Customer directory with balances, sales history and linked or general payments.",
    "Suppliers and purchases with company invoices, batch items, payments and purchase returns in the schema.",
    "Expenses by category and daily or period sale closings with cash reconciliation.",
    "User administration, roles and permissions, impersonation, session tracking and activity events.",
    "Email verification, password reset, new-device alerts and queued transactional email.",
  ],
  responsibilities: [
    "Designed the D1/Drizzle schema, migrations and seed flows.",
    "Built the oRPC API, authentication and role/permission enforcement.",
    "Implemented the TanStack Start dashboard UI and batch-level inventory, sales, purchasing and finance workflows.",
    "Built the Cloudflare Queue mail pipeline, observability, security headers and rate limiting.",
    "Set up staging and production Cloudflare deployments with GitHub Actions CI/CD.",
  ],
  architecture: [
    "TanStack Start SSR on Cloudflare Workers, with routes for public, auth, dashboard and SEO endpoints.",
    "oRPC API at /api/rpc and Better Auth at /api/auth, backed by Drizzle ORM on Cloudflare D1.",
    "Cloudflare Queue producer and consumer for transactional email through worker-mailer over Gmail SMTP.",
    "Sentry error tracking, pino structured logs with request IDs, rate limiting and security headers.",
    "Separate staging and production workers, D1 databases, queues and rate-limit namespaces deployed by GitHub Actions.",
  ],
  implementation: [
    "Per-feature oRPC contracts, procedures and routers with Zod validation and permission middleware.",
    "Purchase batches store cost price, sell price, expiry and remaining quantity; sales reference a specific batch.",
    "Sale invoice reservations keep sequential invoice numbers unique across concurrent sales.",
    "Soft deletes and recycle-bin restore/permanent-delete flows for sales and purchases.",
    "React Email templates and email/thread tables with a queued envelope carrying request IDs.",
  ],
  challenges: [
    "Keeping sequential invoice numbers unique when multiple sales are created at the same time.",
    "Maintaining accurate batch cost, price, expiry and remaining quantity across purchases, sales, returns and soft deletes.",
    "Coordinating Better Auth sessions, devices, roles and permissions with server-side oRPC checks.",
    "Running staging and production Cloudflare bindings without requiring runtime secrets during build or public prerendering.",
  ],
  outcome: [
    "Delivered and deployed a working pharmacy management system with a seeded staging environment for review.",
    "Reusable Cloudflare Workers setup covering D1, queues, rate limiting, Sentry and staging/production splits.",
  ],
  futureImprovements: [
    "Add UI flows for purchase returns and notifications where the schema already exists.",
    "Move transactional email from Gmail SMTP to a provider built for higher volume.",
    "Add a guarded migration step and automated backup/restore checks to the deployment workflow.",
  ],
};

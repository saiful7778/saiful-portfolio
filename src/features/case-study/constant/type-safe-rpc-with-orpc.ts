import gridAnim from "#/assets/lottie/grid.json";

import type { CaseStudyDetailsType } from "../caseStudy.schema";

export const typeSafeRpcWithOrpc: CaseStudyDetailsType = {
  slug: "type-safe-rpc-with-orpc",
  lottieIconData: gridAnim,
  title: "Type-safe RPC in TanStack Start and Next.js with oRPC",
  summary:
    "Adding validated procedures, consistent responses, structured errors and TanStack Query bindings on top of server actions in TanStack Start and Next.js-style frameworks with oRPC.",
  category: "Backend Architecture",
  categoryId: "backend-architecture",
  caseStudyType: "Implementation",
  featured: false,
  technologies: [
    "oRPC",
    { name: "TanStack Start", slug: "tanstack" },
    { name: "TanStack Query", slug: "tanstack" },
    { name: "Next.js", slug: "nextdotjs" },
    { name: "Zod", slug: "zod" },
    { name: "TypeScript", slug: "typescript" },
  ],
  relatedProjects: [],
  tldr: {
    problem:
      "Server actions and server functions are great for calling server code from React, but production apps still need API validation, a predictable response shape, typed error handling and cache-aware client bindings that they do not provide in-built.",
    solution:
      "Define procedures in oRPC with Zod input and output schemas, throw structured ORPCError responses, mount one HTTP handler in the framework and bind the typed client to TanStack Query.",
    decision:
      "Of the available RPC frameworks, oRPC fits best: it is contract-first, framework-agnostic, works with TanStack Start and Next.js, and its TanStack Query integration is first-class.",
    outcome:
      "One validated, end-to-end typed router serves both frameworks, returns consistent success and error shapes, and gives React components TanStack Query hooks without hand-written fetch wrappers.",
  },
  context: [
    "TanStack Start server functions and Next.js Server Actions let a React component call server code almost like a local function. That is excellent developer experience for forms, mutations and quick endpoints; there is no manual fetch route, no JSON plumbing and no client-side type duplication.",
    "In a real production application, though, those calls are still an API boundary: input comes from the network, callers include external clients and tests, failures must be distinguishable, and UI state benefits from caching, deduplication and invalidation. Server actions are a transport and DX feature, not a full API contract.",
    "The same product may also use more than one framework: a TanStack Start app here, a Next.js service there. Rewriting validation and error handling per framework creates drift.",
  ],
  problem: [
    "Server action arguments are only typed at compile time. At runtime the value can be anything, so every action repeats ad-hoc validation and parsing.",
    "Return values are arbitrary. Inconsistent shapes leak into components and make response handling and versioning harder.",
    "Errors are opaque: thrown exceptions lose field-level validation details and do not automatically map domain failures to HTTP status codes or client-readable error codes.",
    "There is no reusable client contract: server actions are not a query layer, so features like query keys, caching, deduplication, SSR prefetching and invalidation must be built or wired separately.",
    "Middleware such as auth, rate limiting and request context is easy to implement differently on every endpoint instead of once around the API.",
    "Reusing the same API from Next.js, TanStack Start, a mobile app or an external partner is not practical when the logic lives inside framework-specific actions.",
  ],
  investigation: [
    "Compared the available RPC approaches. tRPC is mature and type-safe, but it is client-centric and less OpenAPI-native. GraphQL is powerful but heavier than needed. ts-rest is OpenAPI-first with less built-in React Query ergonomics. Hono RPC requires adopting Hono as the HTTP layer.",
    "oRPC stood out because it supports contract-first and procedure-first styles, uses Zod for runtime validation, generates OpenAPI when needed, mounts through a framework-agnostic fetch handler, and ships @orpc/tanstack-query with query keys, query options and mutation options generated from the same router.",
    "Verified that TanStack Start can mount RPCHandler in a server route and that Next.js App Router can mount the same handler in a route handler. The router itself does not depend on either framework.",
    "Kept server actions available for simple form submissions and progressive enhancement, while using oRPC for data reads, writes and anything that needs a stable API contract.",
  ],
  requirements: [
    "Validate inputs and outputs at runtime with a single shared schema.",
    "Return a consistent error contract with codes, status and field issues where relevant.",
    "Share types between server and client without code generation or duplicate interfaces.",
    "Support middleware for auth, context and centralized error mapping.",
    "Integrate directly with TanStack Query for queries, mutations and invalidation.",
    "Work in TanStack Start and Next.js from the same router.",
    "Allow server-side callers to invoke procedures directly without an HTTP round trip.",
  ],
  proposedArchitecture: {
    intro:
      "A single oRPC router holds the procedures. The framework only mounts one fetch handler, the client talks to that endpoint through a typed link, and server-side rendering can call the router directly with the same context.",
    points: [
      "Router: procedures declare input and output Zod schemas, then run handlers with typed context.",
      "Server handler: RPCHandler matches the request to a procedure, validates input, runs middleware and serializes the response or ORPCError.",
      "Framework mount: TanStack Start uses a server route for /api/rpc/$; Next.js uses a route handler at /api/rpc with the same handler.",
      "Client: RPCLink calls the endpoint and createORPCClient returns a typed client; createTanstackQueryUtils turns it into query and mutation helpers.",
      "Server-side calls: an isomorphic client can use createRouterClient on the server to call handlers directly while keeping the fetch link in the browser.",
    ],
  },
  implementation: [
    {
      type: "code",
      title: "Define validated procedures and a router",
      intro:
        "Each procedure owns its input and output contract. Invalid input never reaches the handler, and a handler result that does not match the output schema is a server error rather than an accidental silent leak.",
      language: "ts",
      code: `import { ORPCError, os } from "@orpc/server";
import { z } from "zod";

type Context = { db: Db; user: User | null };
const base = os.$context<Context>();

const todoSchema = z.object({
  id: z.string(),
  title: z.string(),
  done: z.boolean(),
});

export const listTodos = base
  .input(z.object({ limit: z.number().int().min(1).max(50).default(20) }))
  .output(z.array(todoSchema))
  .handler(({ input, context }) =>
    context.db.todo.findMany({ take: input.limit })
  );

export const createTodo = base
  .input(z.object({ title: z.string().trim().min(1, "Title is required") }))
  .output(todoSchema)
  .handler(async ({ input, context }) => {
    if (!context.user) throw new ORPCError("UNAUTHORIZED");
    return context.db.todo.create({
      data: { title: input.title, userId: context.user.id },
    });
  });

export const router = { todo: { list: listTodos, create: createTodo } };`,
      caption:
        "ORPCError carries a semantic code and HTTP status, so domain failures such as unauthorized or not found are handled consistently by the client.",
    },
    {
      type: "code",
      title: "Mount the handler in TanStack Start",
      intro:
        "TanStack Start only needs a server route that forwards every method to the oRPC fetch handler. The same RPCHandler instance can be mounted in a Next.js route handler without changing the router.",
      language: "ts",
      code: `import { createFileRoute } from "@tanstack/react-router";
import { RPCHandler } from "@orpc/server/fetch";
import { router } from "#/oRPC/router";
import { getDb } from "#/lib/db.server";

const handler = new RPCHandler(router);

export const Route = createFileRoute("/api/rpc/$")({
  server: {
    handlers: {
      ANY: async ({ request }) => {
        const { response } = await handler.handle(request, {
          prefix: "/api/rpc",
          context: {
            db: getDb(),
            user: await getSessionUser(request.headers),
          },
        });

        return response ?? new Response("Not found", { status: 404 });
      },
    },
  },
});`,
      caption:
        "In Next.js, a route handler such as app/api/rpc/[[...rest]]/route.ts can call the same handler.handle(new Request(...)) and return the response.",
    },
    {
      type: "code",
      title: "Create a typed client bound to TanStack Query",
      intro:
        "createTanstackQueryUtils derives query keys, query options and mutation options from the router, so components never hand-write URLs, response types or cache keys.",
      language: "ts",
      code: `import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import { createTanstackQueryUtils } from "@orpc/tanstack-query";
import type { RouterClient } from "@orpc/server";
import { router } from "./router";

const link = new RPCLink({
  url: () => window.location.origin + "/api/rpc",
});

export const client: RouterClient<typeof router> = createORPCClient(link);
export const orpc = createTanstackQueryUtils(client);`,
    },
    {
      type: "code",
      title: "Use procedures in a component",
      intro:
        "The generated helpers accept validated inputs and give back standard TanStack Query options, so loading, error and cache behavior stay familiar.",
      language: "tsx",
      code: `const queryClient = useQueryClient();
const todos = useQuery(
  orpc.todo.list.queryOptions({ input: { limit: 20 } })
);

const createTodo = useMutation(
  orpc.todo.create.mutationOptions({
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: orpc.todo.list.queryKey({ input: {} }),
      }),
  })
);`,
    },
    {
      type: "list",
      title: "Production details that server actions leave to you",
      items: [
        "Use an error middleware on the base builder to map domain errors into ORPCError with stable codes and HTTP statuses; validation failures arrive as BAD_REQUEST with field-level issues.",
        "Add auth middleware once so every protected procedure receives a user and rejects unauthenticated calls before the handler runs.",
        "When cookies authenticate the RPC endpoint, enable oRPC's CSRF protection plugin instead of relying on framework defaults.",
        "For SSR, call the router directly with createRouterClient and request headers; keep the HTTP link for browser calls.",
        "Generate an OpenAPI document from the same router when partners, mobile apps or API docs need it.",
      ],
    },
  ],
  decisions: [
    {
      type: "decision",
      title: "Key decisions",
      decisions: [
        {
          title: "oRPC over tRPC and the other RPC options",
          chosen:
            "Define the API with oRPC procedures and Zod schemas, and bind it to TanStack Query through @orpc/tanstack-query.",
          why: "oRPC is contract-first, framework-agnostic, supports OpenAPI, runs on any fetch-compatible runtime and has first-class TanStack Query support without a separate client layer.",
          alternatives:
            "tRPC for a React-only stack; ts-rest with manual Query wiring; Hono RPC by adopting Hono; GraphQL for a larger schema-first API.",
          advantages: [
            "Same router works in TanStack Start and Next.js",
            "Input and output validation plus typed errors",
            "Built-in TanStack Query keys and options",
            "OpenAPI generation option for non-React clients",
          ],
          disadvantages: [
            "Smaller ecosystem and less onboarding familiarity than tRPC",
            "Requires an explicit HTTP route and client setup",
          ],
          tradeoff:
            "A little more backend structure than server actions in exchange for a reusable, validated API contract.",
        },
        {
          title: "Keep server actions for forms, use RPC for data",
          chosen:
            "Server actions stay for simple form submissions and progressive enhancement; queries, mutations and shared endpoints go through oRPC.",
          why: "Server actions are convenient when the server code and the form live together. They are a poor fit for reusable data APIs, caching and multiple clients.",
          tradeoff:
            "Two calling conventions exist, so the team should document which one a feature should use.",
        },
        {
          title: "Direct router calls during SSR",
          chosen:
            "Use createRouterClient on the server and RPCLink in the browser.",
          why: "Server rendering avoids an unnecessary HTTP request while still using the same handlers and context.",
          tradeoff:
            "The server path must populate context identically to the HTTP route, or behavior can drift between SSR and client calls.",
        },
      ],
    },
  ],
  verification: [
    "Sending a malformed body to a procedure returns a BAD_REQUEST error before the handler runs.",
    "Calling a protected procedure without a session returns UNAUTHORIZED with the expected HTTP status.",
    "A handler returning data outside its output schema fails during development testing instead of reaching the client.",
    "Creating a todo invalidates orpc.todo.list query keys and the list refreshes without a manual refetch call.",
    "Client TypeScript calls reject missing or wrongly typed inputs at compile time.",
    "Mounting the same router in a Next.js route handler returns the same response for the same request.",
  ],
  outcome: [
    "The application has one validated, typed API contract instead of scattered server actions with per-endpoint validation and error handling.",
    "The same procedures can be consumed from TanStack Start components, Next.js routes, tests and future external clients.",
    "TanStack Query caching, invalidation and error handling work from generated helpers without hand-written fetch code.",
    "Server actions remain available where they are the simplest tool, such as progressive-enhancement forms.",
  ],
  limitations: [
    "Adding RPC introduces an explicit HTTP endpoint, a handler, a client and middleware that server actions hide.",
    "Cookie-authenticated RPC endpoints need CSRF protection; using oRPC's plugin is part of the setup, not automatic.",
    "OpenAPI output cannot express every schema transformation or output validation detail identically to runtime types, so generated docs need review.",
    "oRPC's ecosystem is smaller than tRPC's, and its API may still evolve.",
    "Direct server-side calls must replicate HTTP context (headers, auth, database access) to avoid behavior differences.",
  ],
  futureImprovements: [
    "Expose an OpenAPI endpoint for external consumers and API documentation.",
    "Add rate limiting and structured request logging to the RPC route.",
    "Add contract tests that assert error codes and response shapes across the router.",
    "Evaluate response streaming or batching only if specific features need it.",
  ],
  takeaways: [
    "Server actions are great for calling server code from React, but they are not a substitute for a validated API contract.",
    "Validation, consistent responses, structured errors and middleware belong in a shared layer, not in every action.",
    "oRPC fits TanStack Start and Next.js cleanly and pairs naturally with TanStack Query for caching and invalidation.",
  ],
  relatedCaseStudies: [],
};

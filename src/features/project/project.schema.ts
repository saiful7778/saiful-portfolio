import z from "zod";

const techStackItemSchema = z.union([
  z.string(),
  z.object({
    name: z.string(),
    slug: z.string(),
  }),
]);

const decisionSchema = z.object({
  title: z.string(),
  body: z.string(),
  tradeoff: z.string().optional(),
});

const demoAccountSchema = z.object({
  role: z.string(),
  email: z.string(),
  password: z.string(),
});

const galleryImageSchema = z.object({
  src: z.string(),
  alt: z.string(),
  caption: z.string(),
});

export const projectKindSchema = z.enum([
  "client",
  "personal",
  "experiment",
  "product",
  "open-source",
]);
export type ProjectKindType = z.infer<typeof projectKindSchema>;

export const projectItemSchema = z.object({
  slug: z.string(),
  lottieIconData: z.custom<object>(
    (value) =>
      typeof value === "object" && value !== null && !Array.isArray(value),
    "Expected an object"
  ),
  kind: projectKindSchema,
  kindLabel: z.string(),
  title: z.string(),
  summary: z.string(),
  status: z.string(),
  period: z.string().optional(),
  featured: z.boolean(),
  stack: z.array(techStackItemSchema),
});
export type ProjectItemType = z.infer<typeof projectItemSchema>;

export const projectDetailsSchema = projectItemSchema.extend({
  role: z.string(),
  engagement: z.string(),
  context: z.string(),
  problem: z.string(),
  approach: z.array(z.string()),
  decisions: z.array(decisionSchema),
  delivery: z.array(z.string()),
  reflection: z.array(z.string()),
  notPublished: z.string(),
  liveUrl: z.string().optional(),
  stagingUrl: z.string().optional(),
  sourceUrl: z.string().optional(),
  demoAccounts: z.array(demoAccountSchema).optional(),
  gallery: z.array(galleryImageSchema).optional(),
  relatedCaseStudies: z.array(z.string()).optional(),
  features: z.array(z.string()).optional(),
  responsibilities: z.array(z.string()).optional(),
  architecture: z.array(z.string()).optional(),
  implementation: z.array(z.string()).optional(),
  challenges: z.array(z.string()).optional(),
  outcome: z.array(z.string()).optional(),
  futureImprovements: z.array(z.string()).optional(),
  coverImage: z.string().optional(),
});
export type ProjectDetailsType = z.infer<typeof projectDetailsSchema>;

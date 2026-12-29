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
  chosen: z.string(),
  why: z.string(),
  alternatives: z.string().optional(),
  advantages: z.array(z.string()).optional(),
  disadvantages: z.array(z.string()).optional(),
  tradeoff: z.string().optional(),
});

const caseStudySectionSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("prose"),
    title: z.string(),
    body: z.array(z.string()),
  }),
  z.object({
    type: z.literal("list"),
    title: z.string(),
    intro: z.string().optional(),
    items: z.array(z.string()),
  }),
  z.object({
    type: z.literal("code"),
    title: z.string(),
    intro: z.string().optional(),
    language: z.string(),
    code: z.string(),
    caption: z.string().optional(),
  }),
  z.object({
    type: z.literal("architecture"),
    title: z.string(),
    intro: z.string().optional(),
    diagram: z.string(),
    caption: z.string().optional(),
  }),
  z.object({
    type: z.literal("decision"),
    title: z.string(),
    decisions: z.array(decisionSchema),
  }),
  z.object({
    type: z.literal("comparison"),
    title: z.string(),
    intro: z.string().optional(),
    columns: z.array(z.string()),
    rows: z.array(z.array(z.string())),
  }),
  z.object({
    type: z.literal("callout"),
    title: z.string(),
    body: z.string(),
    tone: z.enum(["note", "warning"]).optional(),
  }),
]);
export type CaseStudySectionType = z.infer<typeof caseStudySectionSchema>;

export const caseStudyItemSchema = z.object({
  title: z.string(),
  slug: z.string(),
  lottieIconData: z.custom<object>(
    (value) =>
      typeof value === "object" && value !== null && !Array.isArray(value),
    "Expected an object"
  ),
  summary: z.string(),
  category: z.string(),
  categoryId: z.string(),
  caseStudyType: z.string(),
  featured: z.boolean(),
  technologies: z.array(techStackItemSchema),
  relatedProjects: z.array(z.string()),
  tldr: z.object({
    problem: z.string(),
    solution: z.string(),
    decision: z.string(),
    outcome: z.string(),
  }),
});
export type CaseStudyItemType = z.infer<typeof caseStudyItemSchema>;

export const caseStudyDetailsSchema = caseStudyItemSchema.extend({
  context: z.array(z.string()),
  problem: z.array(z.string()),
  investigation: z.array(z.string()).optional(),
  requirements: z.array(z.string()).optional(),
  proposedArchitecture: z
    .object({
      intro: z.string().optional(),
      diagram: z.string().optional(),
      points: z.array(z.string()).optional(),
    })
    .optional(),
  implementation: z.array(caseStudySectionSchema).optional(),
  decisions: z.array(caseStudySectionSchema).optional(),
  verification: z.array(z.string()).optional(),
  outcome: z.array(z.string()),
  limitations: z.array(z.string()).optional(),
  futureImprovements: z.array(z.string()).optional(),
  takeaways: z.array(z.string()),
  relatedCaseStudies: z.array(z.string()).optional(),
});
export type CaseStudyDetailsType = z.infer<typeof caseStudyDetailsSchema>;

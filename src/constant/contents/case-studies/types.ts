import type { TechStackItem } from "../tech-stacks";

export type CaseStudySection =
  | { type: "prose"; title: string; body: Array<string> }
  | { type: "list"; title: string; intro?: string; items: Array<string> }
  | {
      type: "code";
      title: string;
      intro?: string;
      language: string;
      code: string;
      caption?: string;
    }
  | {
      type: "architecture";
      title: string;
      intro?: string;
      diagram: string;
      caption?: string;
    }
  | {
      type: "decision";
      title: string;
      decisions: Array<{
        title: string;
        chosen: string;
        why: string;
        alternatives?: string;
        advantages?: Array<string>;
        disadvantages?: Array<string>;
        tradeoff?: string;
      }>;
    }
  | {
      type: "comparison";
      title: string;
      intro?: string;
      columns: Array<string>;
      rows: Array<Array<string>>;
    }
  | { type: "callout"; title: string; body: string; tone?: "note" | "warning" };

export type CaseStudy = {
  slug: string;
  lottieIconData: object;
  title: string;
  summary: string;
  category: string;
  categoryId: string;
  caseStudyType: string;
  technologies: Array<TechStackItem>;
  relatedProjects: Array<string>; // project slugs
  tldr: {
    problem: string;
    solution: string;
    decision: string;
    outcome: string;
  };
  context: Array<string>;
  problem: Array<string>;
  investigation?: Array<string>;
  requirements?: Array<string>;
  proposedArchitecture?: {
    intro?: string;
    diagram?: string;
    points?: Array<string>;
  };
  implementation?: Array<CaseStudySection>;
  decisions?: Array<CaseStudySection>;
  verification?: Array<string>;
  outcome: Array<string>;
  limitations?: Array<string>;
  futureImprovements?: Array<string>;
  takeaways: Array<string>;
  relatedCaseStudies?: Array<string>;
};

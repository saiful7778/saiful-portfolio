import * as msg from "#paraglide/messages";
import { localizeUrl } from "#paraglide/runtime.js";

import type { AppLocale } from "#/lib/i18n";

import { bullets } from "./md";
import type { TechStackItem } from "./tech-stacks";

export type ServiceGroup = {
  title: string;
  body?: string;
  points?: Array<string>;
  techs?: Array<TechStackItem>;
};

export type ServiceSection = {
  title: string;
  intro?: string;
  points?: Array<string>;
  groups?: Array<ServiceGroup>;
  closing?: string;
  numbered?: boolean;
};

export type ServiceDetail = {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  lead: Array<string>;
  meta: { title: string; description: string };
  ctaPrimary: string;
  ctaSecondary: string;
  problem: {
    title: string;
    intro?: string;
    points: Array<string>;
    closing?: string;
  };
  sections: Array<ServiceSection>;
  faqs: Array<{ q: string; a: string }>;
  cta: { title: string; body: string; label: string };
  related: Array<string>;
};

export const SERVICE_SLUGS = [
  "saas-mvp-development",
  "business-dashboards",
  "backend-api-development",
  "ai-integration",
  "web-application-development",
] as const;

/** A function, not a constant, because messages resolve per request. */
export const SERVICE_DETAILS = (): Array<ServiceDetail> => [
  {
    slug: "saas-mvp-development",
    name: msg.service_1_name(),
    eyebrow: msg.service_1_eyebrow(),
    title: msg.service_1_headline(),
    lead: [
      msg.service_1_lead_1(),
      msg.service_1_lead_2(),
      msg.service_1_lead_3(),
    ],
    meta: {
      title: msg.service_1_page_title(),
      description: msg.service_1_meta_description(),
    },
    ctaPrimary: msg.service_1_cta_primary(),
    ctaSecondary: msg.service_1_cta_secondary(),
    problem: {
      title: msg.service_1_problem_title(),
      intro: msg.service_1_problem_intro(),
      points: [
        msg.service_1_problem_point_1(),
        msg.service_1_problem_point_2(),
        msg.service_1_problem_point_3(),
        msg.service_1_problem_point_4(),
        msg.service_1_problem_point_5(),
        msg.service_1_problem_point_6(),
      ],
      closing: msg.service_1_problem_closing(),
    },
    sections: [
      {
        title: msg.service_1_capabilities_title(),
        intro: msg.service_1_capabilities_intro(),
        groups: [
          {
            title: msg.service_1_capabilities_group_1_title(),
            points: [
              msg.service_1_capabilities_group_1_point_1(),
              msg.service_1_capabilities_group_1_point_2(),
              msg.service_1_capabilities_group_1_point_3(),
              msg.service_1_capabilities_group_1_point_4(),
            ],
          },
          {
            title: msg.service_1_capabilities_group_2_title(),
            points: [
              msg.service_1_capabilities_group_2_point_1(),
              msg.service_1_capabilities_group_2_point_2(),
              msg.service_1_capabilities_group_2_point_3(),
              msg.service_1_capabilities_group_2_point_4(),
            ],
          },
          {
            title: msg.service_1_capabilities_group_3_title(),
            points: [
              msg.service_1_capabilities_group_3_point_1(),
              msg.service_1_capabilities_group_3_point_2(),
              msg.service_1_capabilities_group_3_point_3(),
              msg.service_1_capabilities_group_3_point_4(),
            ],
          },
          {
            title: msg.service_1_capabilities_group_4_title(),
            points: [
              msg.service_1_capabilities_group_4_point_1(),
              msg.service_1_capabilities_group_4_point_2(),
              msg.service_1_capabilities_group_4_point_3(),
              msg.service_1_capabilities_group_4_point_4(),
              msg.service_1_capabilities_group_4_point_5(),
            ],
          },
          {
            title: msg.service_1_capabilities_group_5_title(),
            points: [
              msg.service_1_capabilities_group_5_point_1(),
              msg.service_1_capabilities_group_5_point_2(),
              msg.service_1_capabilities_group_5_point_3(),
              msg.service_1_capabilities_group_5_point_4(),
            ],
          },
        ],
      },
      {
        title: msg.service_1_approach_title(),
        intro: msg.service_1_approach_intro(),
        numbered: true,
        groups: [
          {
            title: msg.service_1_approach_group_1_title(),
            body: msg.service_1_approach_group_1_body(),
          },
          {
            title: msg.service_1_approach_group_2_title(),
            body: msg.service_1_approach_group_2_body(),
          },
          {
            title: msg.service_1_approach_group_3_title(),
            body: msg.service_1_approach_group_3_body(),
          },
          {
            title: msg.service_1_approach_group_4_title(),
            body: msg.service_1_approach_group_4_body(),
          },
          {
            title: msg.service_1_approach_group_5_title(),
            body: msg.service_1_approach_group_5_body(),
          },
          {
            title: msg.service_1_approach_group_6_title(),
            body: msg.service_1_approach_group_6_body(),
          },
        ],
      },
      {
        title: msg.service_1_technology_title(),
        intro: msg.service_1_technology_intro(),
        closing: msg.service_1_technology_closing(),
        groups: [
          {
            title: msg.service_1_technology_group_1_title(),
            techs: [
              { name: "React", slug: "react" },
              { name: "Next.js", slug: "nextdotjs" },
              { name: "TanStack", slug: "tanstack" },
            ],
          },
          {
            title: msg.service_1_technology_group_2_title(),
            techs: [
              { name: "Node.js", slug: "nodedotjs" },
              { name: "Express.js", slug: "express" },
              { name: "Hono", slug: "hono" },
              { name: "NestJS", slug: "nestjs" },
            ],
          },
          {
            title: msg.service_1_technology_group_3_title(),
            techs: [
              { name: "PostgreSQL", slug: "postgresql" },
              { name: "Drizzle ORM", slug: "drizzle" },
            ],
          },
          {
            title: msg.service_1_technology_group_4_title(),
            techs: [
              { name: "Cloudflare", slug: "cloudflare" },
              { name: "Docker", slug: "docker" },
              "VPS",
            ],
          },
          {
            title: msg.service_1_technology_group_5_title(),
            techs: [{ name: "Better Auth", slug: "betterauth" }, "OAuth"],
          },
          {
            title: msg.service_1_technology_group_6_title(),
            techs: [{ name: "Stripe", slug: "stripe" }, "Polar"],
          },
          {
            title: msg.service_1_technology_group_7_title(),
            techs: [
              { name: "Redis", slug: "redis" },
              "BullMQ",
              { name: "Cloudflare Queues", slug: "cloudflare" },
            ],
          },
        ],
      },
      {
        title: msg.service_1_deliverables_title(),
        intro: msg.service_1_deliverables_intro(),
        points: [
          msg.service_1_deliverables_point_1(),
          msg.service_1_deliverables_point_2(),
          msg.service_1_deliverables_point_3(),
          msg.service_1_deliverables_point_4(),
          msg.service_1_deliverables_point_5(),
          msg.service_1_deliverables_point_6(),
          msg.service_1_deliverables_point_7(),
          msg.service_1_deliverables_point_8(),
          msg.service_1_deliverables_point_9(),
        ],
      },
    ],
    faqs: [
      {
        q: msg.service_1_faq_1_q(),
        a: msg.service_1_faq_1_a(),
      },
      {
        q: msg.service_1_faq_2_q(),
        a: msg.service_1_faq_2_a(),
      },
      {
        q: msg.service_1_faq_3_q(),
        a: msg.service_1_faq_3_a(),
      },
      {
        q: msg.service_1_faq_4_q(),
        a: msg.service_1_faq_4_a(),
      },
      {
        q: msg.service_1_faq_5_q(),
        a: msg.service_1_faq_5_a(),
      },
      {
        q: msg.service_1_faq_6_q(),
        a: msg.service_1_faq_6_a(),
      },
    ],
    cta: {
      title: msg.service_1_cta_title(),
      body: msg.service_1_cta_body(),
      label: msg.service_1_cta_label(),
    },
    related: ["backend-api-development", "ai-integration"],
  },
  {
    slug: "business-dashboards",
    name: msg.service_2_name(),
    eyebrow: msg.service_2_eyebrow(),
    title: msg.service_2_headline(),
    lead: [
      msg.service_2_lead_1(),
      msg.service_2_lead_2(),
      msg.service_2_lead_3(),
    ],
    meta: {
      title: msg.service_2_page_title(),
      description: msg.service_2_meta_description(),
    },
    ctaPrimary: msg.service_2_cta_primary(),
    ctaSecondary: msg.service_2_cta_secondary(),
    problem: {
      title: msg.service_2_problem_title(),
      intro: msg.service_2_problem_intro(),
      points: [
        msg.service_2_problem_point_1(),
        msg.service_2_problem_point_2(),
        msg.service_2_problem_point_3(),
        msg.service_2_problem_point_4(),
        msg.service_2_problem_point_5(),
        msg.service_2_problem_point_6(),
      ],
      closing: msg.service_2_problem_closing(),
    },
    sections: [
      {
        title: msg.service_2_capabilities_title(),
        groups: [
          {
            title: msg.service_2_capabilities_group_1_title(),
            points: [
              msg.service_2_capabilities_group_1_point_1(),
              msg.service_2_capabilities_group_1_point_2(),
              msg.service_2_capabilities_group_1_point_3(),
              msg.service_2_capabilities_group_1_point_4(),
            ],
          },
          {
            title: msg.service_2_capabilities_group_2_title(),
            points: [
              msg.service_2_capabilities_group_2_point_1(),
              msg.service_2_capabilities_group_2_point_2(),
              msg.service_2_capabilities_group_2_point_3(),
              msg.service_2_capabilities_group_2_point_4(),
            ],
          },
          {
            title: msg.service_2_capabilities_group_3_title(),
            points: [
              msg.service_2_capabilities_group_3_point_1(),
              msg.service_2_capabilities_group_3_point_2(),
              msg.service_2_capabilities_group_3_point_3(),
              msg.service_2_capabilities_group_3_point_4(),
            ],
          },
          {
            title: msg.service_2_capabilities_group_4_title(),
            points: [
              msg.service_2_capabilities_group_4_point_1(),
              msg.service_2_capabilities_group_4_point_2(),
              msg.service_2_capabilities_group_4_point_3(),
              msg.service_2_capabilities_group_4_point_4(),
            ],
          },
          {
            title: msg.service_2_capabilities_group_5_title(),
            points: [
              msg.service_2_capabilities_group_5_point_1(),
              msg.service_2_capabilities_group_5_point_2(),
              msg.service_2_capabilities_group_5_point_3(),
              msg.service_2_capabilities_group_5_point_4(),
            ],
          },
          {
            title: msg.service_2_capabilities_group_6_title(),
            points: [
              msg.service_2_capabilities_group_6_point_1(),
              msg.service_2_capabilities_group_6_point_2(),
              msg.service_2_capabilities_group_6_point_3(),
              msg.service_2_capabilities_group_6_point_4(),
            ],
          },
        ],
      },
      {
        title: msg.service_2_usecases_title(),
        intro: msg.service_2_usecases_intro(),
        closing: msg.service_2_usecases_closing(),
        groups: [
          {
            title: msg.service_2_usecases_group_1_title(),
            body: msg.service_2_usecases_group_1_body(),
          },
          {
            title: msg.service_2_usecases_group_2_title(),
            body: msg.service_2_usecases_group_2_body(),
          },
          {
            title: msg.service_2_usecases_group_3_title(),
            body: msg.service_2_usecases_group_3_body(),
          },
          {
            title: msg.service_2_usecases_group_4_title(),
            body: msg.service_2_usecases_group_4_body(),
          },
        ],
      },
      {
        title: msg.service_2_approach_title(),
        numbered: true,
        groups: [
          {
            title: msg.service_2_approach_group_1_title(),
            body: msg.service_2_approach_group_1_body(),
          },
          {
            title: msg.service_2_approach_group_2_title(),
            body: msg.service_2_approach_group_2_body(),
          },
          {
            title: msg.service_2_approach_group_3_title(),
            body: msg.service_2_approach_group_3_body(),
          },
          {
            title: msg.service_2_approach_group_4_title(),
            body: msg.service_2_approach_group_4_body(),
          },
          {
            title: msg.service_2_approach_group_5_title(),
            body: msg.service_2_approach_group_5_body(),
          },
          {
            title: msg.service_2_approach_group_6_title(),
            body: msg.service_2_approach_group_6_body(),
          },
        ],
      },
      {
        title: msg.service_2_deliverables_title(),
        intro: msg.service_2_deliverables_intro(),
        points: [
          msg.service_2_deliverables_point_1(),
          msg.service_2_deliverables_point_2(),
          msg.service_2_deliverables_point_3(),
          msg.service_2_deliverables_point_4(),
          msg.service_2_deliverables_point_5(),
          msg.service_2_deliverables_point_6(),
          msg.service_2_deliverables_point_7(),
          msg.service_2_deliverables_point_8(),
          msg.service_2_deliverables_point_9(),
          msg.service_2_deliverables_point_10(),
          msg.service_2_deliverables_point_11(),
        ],
      },
    ],
    faqs: [
      {
        q: msg.service_2_faq_1_q(),
        a: msg.service_2_faq_1_a(),
      },
      {
        q: msg.service_2_faq_2_q(),
        a: msg.service_2_faq_2_a(),
      },
      {
        q: msg.service_2_faq_3_q(),
        a: msg.service_2_faq_3_a(),
      },
      {
        q: msg.service_2_faq_4_q(),
        a: msg.service_2_faq_4_a(),
      },
      {
        q: msg.service_2_faq_5_q(),
        a: msg.service_2_faq_5_a(),
      },
      {
        q: msg.service_2_faq_6_q(),
        a: msg.service_2_faq_6_a(),
      },
    ],
    cta: {
      title: msg.service_2_cta_title(),
      body: msg.service_2_cta_body(),
      label: msg.service_2_cta_label(),
    },
    related: ["backend-api-development", "web-application-development"],
  },
  {
    slug: "backend-api-development",
    name: msg.service_3_name(),
    eyebrow: msg.service_3_eyebrow(),
    title: msg.service_3_headline(),
    lead: [
      msg.service_3_lead_1(),
      msg.service_3_lead_2(),
      msg.service_3_lead_3(),
    ],
    meta: {
      title: msg.service_3_page_title(),
      description: msg.service_3_meta_description(),
    },
    ctaPrimary: msg.service_3_cta_primary(),
    ctaSecondary: msg.service_3_cta_secondary(),
    problem: {
      title: msg.service_3_problem_title(),
      intro: msg.service_3_problem_intro(),
      points: [
        msg.service_3_problem_point_1(),
        msg.service_3_problem_point_2(),
        msg.service_3_problem_point_3(),
        msg.service_3_problem_point_4(),
        msg.service_3_problem_point_5(),
        msg.service_3_problem_point_6(),
        msg.service_3_problem_point_7(),
        msg.service_3_problem_point_8(),
      ],
      closing: msg.service_3_problem_closing(),
    },
    sections: [
      {
        title: msg.service_3_capabilities_title(),
        groups: [
          {
            title: msg.service_3_capabilities_group_1_title(),
            points: [
              msg.service_3_capabilities_group_1_point_1(),
              msg.service_3_capabilities_group_1_point_2(),
              msg.service_3_capabilities_group_1_point_3(),
              msg.service_3_capabilities_group_1_point_4(),
              msg.service_3_capabilities_group_1_point_5(),
            ],
          },
          {
            title: msg.service_3_capabilities_group_2_title(),
            points: [
              msg.service_3_capabilities_group_2_point_1(),
              msg.service_3_capabilities_group_2_point_2(),
              msg.service_3_capabilities_group_2_point_3(),
              msg.service_3_capabilities_group_2_point_4(),
              msg.service_3_capabilities_group_2_point_5(),
            ],
          },
          {
            title: msg.service_3_capabilities_group_3_title(),
            points: [
              msg.service_3_capabilities_group_3_point_1(),
              msg.service_3_capabilities_group_3_point_2(),
              msg.service_3_capabilities_group_3_point_3(),
              msg.service_3_capabilities_group_3_point_4(),
              msg.service_3_capabilities_group_3_point_5(),
            ],
          },
          {
            title: msg.service_3_capabilities_group_4_title(),
            points: [
              msg.service_3_capabilities_group_4_point_1(),
              msg.service_3_capabilities_group_4_point_2(),
              msg.service_3_capabilities_group_4_point_3(),
              msg.service_3_capabilities_group_4_point_4(),
              msg.service_3_capabilities_group_4_point_5(),
            ],
          },
          {
            title: msg.service_3_capabilities_group_5_title(),
            points: [
              msg.service_3_capabilities_group_5_point_1(),
              msg.service_3_capabilities_group_5_point_2(),
              msg.service_3_capabilities_group_5_point_3(),
              msg.service_3_capabilities_group_5_point_4(),
            ],
          },
          {
            title: msg.service_3_capabilities_group_6_title(),
            points: [
              msg.service_3_capabilities_group_6_point_1(),
              msg.service_3_capabilities_group_6_point_2(),
              msg.service_3_capabilities_group_6_point_3(),
              msg.service_3_capabilities_group_6_point_4(),
            ],
          },
        ],
      },
      {
        title: msg.service_3_architecture_title(),
        intro: msg.service_3_architecture_intro(),
        groups: [
          {
            title: msg.service_3_architecture_group_1_title(),
            body: msg.service_3_architecture_group_1_body(),
          },
          {
            title: msg.service_3_architecture_group_2_title(),
            body: msg.service_3_architecture_group_2_body(),
          },
          {
            title: msg.service_3_architecture_group_3_title(),
            body: msg.service_3_architecture_group_3_body(),
          },
          {
            title: msg.service_3_architecture_group_4_title(),
            body: msg.service_3_architecture_group_4_body(),
          },
          {
            title: msg.service_3_architecture_group_5_title(),
            body: msg.service_3_architecture_group_5_body(),
          },
        ],
      },
      {
        title: msg.service_3_technology_title(),
        intro: msg.service_3_technology_intro(),
        closing: msg.service_3_technology_closing(),
        groups: [
          {
            title: msg.service_3_technology_group_1_title(),
            techs: [
              { name: "TypeScript", slug: "typescript" },
              { name: "JavaScript", slug: "javascript" },
            ],
          },
          {
            title: msg.service_3_technology_group_2_title(),
            techs: [{ name: "Node.js", slug: "nodedotjs" }],
          },
          {
            title: msg.service_3_technology_group_3_title(),
            techs: [
              { name: "Express.js", slug: "express" },
              { name: "Hono", slug: "hono" },
              { name: "NestJS", slug: "nestjs" },
            ],
          },
          {
            title: msg.service_3_technology_group_4_title(),
            techs: [
              { name: "PostgreSQL", slug: "postgresql" },
              { name: "MongoDB", slug: "mongodb" },
            ],
          },
          {
            title: msg.service_3_technology_group_5_title(),
            techs: [
              { name: "Drizzle ORM", slug: "drizzle" },
              { name: "Mongoose", slug: "mongoose" },
            ],
          },
          {
            title: msg.service_3_technology_group_6_title(),
            techs: [{ name: "Redis", slug: "redis" }],
          },
          {
            title: msg.service_3_technology_group_7_title(),
            techs: [{ name: "BullMQ", slug: "redbull" }],
          },
          {
            title: msg.service_3_technology_group_8_title(),
            techs: [
              { name: "Socket.IO", slug: "socketdotio" },
              "Server-Sent Events",
            ],
          },
          {
            title: msg.service_3_technology_group_9_title(),
            techs: [
              { name: "Cloudflare", slug: "cloudflare" },
              { name: "Docker", slug: "docker" },
              "VPS",
            ],
          },
          {
            title: msg.service_3_technology_group_10_title(),
            techs: [
              "Pino",
              { name: "Prometheus", slug: "prometheus" },
              { name: "Grafana", slug: "grafana" },
              "Loki",
            ],
          },
        ],
      },
      {
        title: msg.service_3_deliverables_title(),
        intro: msg.service_3_deliverables_intro(),
        points: [
          msg.service_3_deliverables_point_1(),
          msg.service_3_deliverables_point_2(),
          msg.service_3_deliverables_point_3(),
          msg.service_3_deliverables_point_4(),
          msg.service_3_deliverables_point_5(),
          msg.service_3_deliverables_point_6(),
          msg.service_3_deliverables_point_7(),
          msg.service_3_deliverables_point_8(),
          msg.service_3_deliverables_point_9(),
          msg.service_3_deliverables_point_10(),
        ],
      },
    ],
    faqs: [
      {
        q: msg.service_3_faq_1_q(),
        a: msg.service_3_faq_1_a(),
      },
      {
        q: msg.service_3_faq_2_q(),
        a: msg.service_3_faq_2_a(),
      },
      {
        q: msg.service_3_faq_3_q(),
        a: msg.service_3_faq_3_a(),
      },
      {
        q: msg.service_3_faq_4_q(),
        a: msg.service_3_faq_4_a(),
      },
      {
        q: msg.service_3_faq_5_q(),
        a: msg.service_3_faq_5_a(),
      },
      {
        q: msg.service_3_faq_6_q(),
        a: msg.service_3_faq_6_a(),
      },
    ],
    cta: {
      title: msg.service_3_cta_title(),
      body: msg.service_3_cta_body(),
      label: msg.service_3_cta_label(),
    },
    related: ["saas-mvp-development", "web-application-development"],
  },
  {
    slug: "ai-integration",
    name: msg.service_4_name(),
    eyebrow: msg.service_4_eyebrow(),
    title: msg.service_4_headline(),
    lead: [
      msg.service_4_lead_1(),
      msg.service_4_lead_2(),
      msg.service_4_lead_3(),
    ],
    meta: {
      title: msg.service_4_page_title(),
      description: msg.service_4_meta_description(),
    },
    ctaPrimary: msg.service_4_cta_primary(),
    ctaSecondary: msg.service_4_cta_secondary(),
    problem: {
      title: msg.service_4_problem_title(),
      intro: msg.service_4_problem_intro(),
      points: [
        msg.service_4_problem_point_1(),
        msg.service_4_problem_point_2(),
        msg.service_4_problem_point_3(),
        msg.service_4_problem_point_4(),
        msg.service_4_problem_point_5(),
      ],
      closing: msg.service_4_problem_closing(),
    },
    sections: [
      {
        title: msg.service_4_capabilities_title(),
        groups: [
          {
            title: msg.service_4_capabilities_group_1_title(),
            points: [
              msg.service_4_capabilities_group_1_point_1(),
              msg.service_4_capabilities_group_1_point_2(),
              msg.service_4_capabilities_group_1_point_3(),
              msg.service_4_capabilities_group_1_point_4(),
            ],
          },
          {
            title: msg.service_4_capabilities_group_2_title(),
            points: [
              msg.service_4_capabilities_group_2_point_1(),
              msg.service_4_capabilities_group_2_point_2(),
              msg.service_4_capabilities_group_2_point_3(),
              msg.service_4_capabilities_group_2_point_4(),
              msg.service_4_capabilities_group_2_point_5(),
            ],
          },
          {
            title: msg.service_4_capabilities_group_3_title(),
            points: [
              msg.service_4_capabilities_group_3_point_1(),
              msg.service_4_capabilities_group_3_point_2(),
              msg.service_4_capabilities_group_3_point_3(),
              msg.service_4_capabilities_group_3_point_4(),
              msg.service_4_capabilities_group_3_point_5(),
            ],
          },
          {
            title: msg.service_4_capabilities_group_4_title(),
            points: [
              msg.service_4_capabilities_group_4_point_1(),
              msg.service_4_capabilities_group_4_point_2(),
              msg.service_4_capabilities_group_4_point_3(),
              msg.service_4_capabilities_group_4_point_4(),
              msg.service_4_capabilities_group_4_point_5(),
            ],
          },
          {
            title: msg.service_4_capabilities_group_5_title(),
            points: [
              msg.service_4_capabilities_group_5_point_1(),
              msg.service_4_capabilities_group_5_point_2(),
              msg.service_4_capabilities_group_5_point_3(),
              msg.service_4_capabilities_group_5_point_4(),
              msg.service_4_capabilities_group_5_point_5(),
            ],
          },
        ],
      },
      {
        title: msg.service_4_examples_title(),
        closing: msg.service_4_examples_closing(),
        groups: [
          {
            title: msg.service_4_examples_group_1_title(),
            body: msg.service_4_examples_group_1_body(),
          },
          {
            title: msg.service_4_examples_group_2_title(),
            body: msg.service_4_examples_group_2_body(),
          },
          {
            title: msg.service_4_examples_group_3_title(),
            body: msg.service_4_examples_group_3_body(),
          },
          {
            title: msg.service_4_examples_group_4_title(),
            body: msg.service_4_examples_group_4_body(),
          },
          {
            title: msg.service_4_examples_group_5_title(),
            body: msg.service_4_examples_group_5_body(),
          },
        ],
      },
      {
        title: msg.service_4_engineering_title(),
        intro: msg.service_4_engineering_intro(),
        groups: [
          {
            title: msg.service_4_engineering_group_1_title(),
            body: msg.service_4_engineering_group_1_body(),
          },
          {
            title: msg.service_4_engineering_group_2_title(),
            body: msg.service_4_engineering_group_2_body(),
          },
          {
            title: msg.service_4_engineering_group_3_title(),
            body: msg.service_4_engineering_group_3_body(),
          },
          {
            title: msg.service_4_engineering_group_4_title(),
            body: msg.service_4_engineering_group_4_body(),
          },
          {
            title: msg.service_4_engineering_group_5_title(),
            body: msg.service_4_engineering_group_5_body(),
          },
          {
            title: msg.service_4_engineering_group_6_title(),
            body: msg.service_4_engineering_group_6_body(),
          },
        ],
      },
      {
        title: msg.service_4_technology_title(),
        intro: msg.service_4_technology_intro(),
        closing: msg.service_4_technology_closing(),
        groups: [
          {
            title: msg.service_4_technology_group_1_title(),
            techs: ["OpenRouter"],
          },
          {
            title: msg.service_4_technology_group_2_title(),
            techs: [
              { name: "Vercel AI SDK", slug: "vercel" },
              { name: "TanStack AI SDK", slug: "tanstack" },
            ],
          },
          {
            title: msg.service_4_technology_group_3_title(),
            techs: [{ name: "LangChain", slug: "langchain" }, "LangGraph"],
          },
          {
            title: msg.service_4_technology_group_4_title(),
            techs: [{ name: "MCP", slug: "modelcontextprotocol" }],
          },
          {
            title: msg.service_4_technology_group_5_title(),
            techs: [
              { name: "Node.js", slug: "nodedotjs" },
              { name: "TypeScript", slug: "typescript" },
            ],
          },
          {
            title: msg.service_4_technology_group_6_title(),
            techs: [{ name: "Zod", slug: "zod" }],
          },
          {
            title: msg.service_4_technology_group_7_title(),
            techs: ["Server-Sent Events", "AI SDK streaming"],
          },
        ],
      },
      {
        title: msg.service_4_considerations_title(),
        intro: msg.service_4_considerations_intro(),
        closing: msg.service_4_considerations_closing(),
        points: [
          msg.service_4_considerations_point_1(),
          msg.service_4_considerations_point_2(),
          msg.service_4_considerations_point_3(),
          msg.service_4_considerations_point_4(),
          msg.service_4_considerations_point_5(),
          msg.service_4_considerations_point_6(),
          msg.service_4_considerations_point_7(),
        ],
      },
    ],
    faqs: [
      {
        q: msg.service_4_faq_1_q(),
        a: msg.service_4_faq_1_a(),
      },
      {
        q: msg.service_4_faq_2_q(),
        a: msg.service_4_faq_2_a(),
      },
      {
        q: msg.service_4_faq_3_q(),
        a: msg.service_4_faq_3_a(),
      },
      {
        q: msg.service_4_faq_4_q(),
        a: msg.service_4_faq_4_a(),
      },
      {
        q: msg.service_4_faq_5_q(),
        a: msg.service_4_faq_5_a(),
      },
      {
        q: msg.service_4_faq_6_q(),
        a: msg.service_4_faq_6_a(),
      },
    ],
    cta: {
      title: msg.service_4_cta_title(),
      body: msg.service_4_cta_body(),
      label: msg.service_4_cta_label(),
    },
    related: ["backend-api-development", "saas-mvp-development"],
  },
  {
    slug: "web-application-development",
    name: msg.service_5_name(),
    eyebrow: msg.service_5_eyebrow(),
    title: msg.service_5_headline(),
    lead: [
      msg.service_5_lead_1(),
      msg.service_5_lead_2(),
      msg.service_5_lead_3(),
    ],
    meta: {
      title: msg.service_5_page_title(),
      description: msg.service_5_meta_description(),
    },
    ctaPrimary: msg.service_5_cta_primary(),
    ctaSecondary: msg.service_5_cta_secondary(),
    problem: {
      title: msg.service_5_problem_title(),
      intro: msg.service_5_problem_intro(),
      points: [
        msg.service_5_problem_point_1(),
        msg.service_5_problem_point_2(),
        msg.service_5_problem_point_3(),
        msg.service_5_problem_point_4(),
        msg.service_5_problem_point_5(),
        msg.service_5_problem_point_6(),
      ],
      closing: msg.service_5_problem_closing(),
    },
    sections: [
      {
        title: msg.service_5_capabilities_title(),
        closing: msg.service_5_capabilities_closing(),
        groups: [
          {
            title: msg.service_5_capabilities_group_1_title(),
            points: [
              msg.service_5_capabilities_group_1_point_1(),
              msg.service_5_capabilities_group_1_point_2(),
              msg.service_5_capabilities_group_1_point_3(),
              msg.service_5_capabilities_group_1_point_4(),
            ],
          },
          {
            title: msg.service_5_capabilities_group_2_title(),
            points: [
              msg.service_5_capabilities_group_2_point_1(),
              msg.service_5_capabilities_group_2_point_2(),
              msg.service_5_capabilities_group_2_point_3(),
              msg.service_5_capabilities_group_2_point_4(),
            ],
          },
          {
            title: msg.service_5_capabilities_group_3_title(),
            points: [
              msg.service_5_capabilities_group_3_point_1(),
              msg.service_5_capabilities_group_3_point_2(),
              msg.service_5_capabilities_group_3_point_3(),
              msg.service_5_capabilities_group_3_point_4(),
            ],
          },
          {
            title: msg.service_5_capabilities_group_4_title(),
            points: [
              msg.service_5_capabilities_group_4_point_1(),
              msg.service_5_capabilities_group_4_point_2(),
              msg.service_5_capabilities_group_4_point_3(),
              msg.service_5_capabilities_group_4_point_4(),
            ],
          },
          {
            title: msg.service_5_capabilities_group_5_title(),
            points: [
              msg.service_5_capabilities_group_5_point_1(),
              msg.service_5_capabilities_group_5_point_2(),
              msg.service_5_capabilities_group_5_point_3(),
              msg.service_5_capabilities_group_5_point_4(),
            ],
          },
        ],
      },
      {
        title: msg.service_5_why_title(),
        groups: [
          {
            title: msg.service_5_why_group_1_title(),
            body: msg.service_5_why_group_1_body(),
          },
          {
            title: msg.service_5_why_group_2_title(),
            body: msg.service_5_why_group_2_body(),
          },
          {
            title: msg.service_5_why_group_3_title(),
            body: msg.service_5_why_group_3_body(),
          },
          {
            title: msg.service_5_why_group_4_title(),
            body: msg.service_5_why_group_4_body(),
          },
          {
            title: msg.service_5_why_group_5_title(),
            body: msg.service_5_why_group_5_body(),
          },
        ],
      },
      {
        title: msg.service_5_process_title(),
        numbered: true,
        groups: [
          {
            title: msg.service_5_process_group_1_title(),
            body: msg.service_5_process_group_1_body(),
          },
          {
            title: msg.service_5_process_group_2_title(),
            body: msg.service_5_process_group_2_body(),
          },
          {
            title: msg.service_5_process_group_3_title(),
            body: msg.service_5_process_group_3_body(),
          },
          {
            title: msg.service_5_process_group_4_title(),
            body: msg.service_5_process_group_4_body(),
          },
          {
            title: msg.service_5_process_group_5_title(),
            body: msg.service_5_process_group_5_body(),
          },
          {
            title: msg.service_5_process_group_6_title(),
            body: msg.service_5_process_group_6_body(),
          },
          {
            title: msg.service_5_process_group_7_title(),
            body: msg.service_5_process_group_7_body(),
          },
        ],
      },
      {
        title: msg.service_5_fullstack_title(),
        intro: msg.service_5_fullstack_intro(),
        groups: [
          {
            title: msg.service_5_fullstack_group_1_title(),
            body: msg.service_5_fullstack_group_1_body(),
          },
          {
            title: msg.service_5_fullstack_group_2_title(),
            body: msg.service_5_fullstack_group_2_body(),
          },
          {
            title: msg.service_5_fullstack_group_3_title(),
            body: msg.service_5_fullstack_group_3_body(),
          },
          {
            title: msg.service_5_fullstack_group_4_title(),
            body: msg.service_5_fullstack_group_4_body(),
          },
          {
            title: msg.service_5_fullstack_group_5_title(),
            body: msg.service_5_fullstack_group_5_body(),
          },
        ],
      },
      {
        title: msg.service_5_deliverables_title(),
        intro: msg.service_5_deliverables_intro(),
        points: [
          msg.service_5_deliverables_point_1(),
          msg.service_5_deliverables_point_2(),
          msg.service_5_deliverables_point_3(),
          msg.service_5_deliverables_point_4(),
          msg.service_5_deliverables_point_5(),
          msg.service_5_deliverables_point_6(),
          msg.service_5_deliverables_point_7(),
          msg.service_5_deliverables_point_8(),
          msg.service_5_deliverables_point_9(),
          msg.service_5_deliverables_point_10(),
        ],
      },
    ],
    faqs: [
      {
        q: msg.service_5_faq_1_q(),
        a: msg.service_5_faq_1_a(),
      },
      {
        q: msg.service_5_faq_2_q(),
        a: msg.service_5_faq_2_a(),
      },
      {
        q: msg.service_5_faq_3_q(),
        a: msg.service_5_faq_3_a(),
      },
      {
        q: msg.service_5_faq_4_q(),
        a: msg.service_5_faq_4_a(),
      },
      {
        q: msg.service_5_faq_5_q(),
        a: msg.service_5_faq_5_a(),
      },
      {
        q: msg.service_5_faq_6_q(),
        a: msg.service_5_faq_6_a(),
      },
    ],
    cta: {
      title: msg.service_5_cta_title(),
      body: msg.service_5_cta_body(),
      label: msg.service_5_cta_label(),
    },
    related: ["business-dashboards", "saas-mvp-development"],
  },
];

/** Markdown version of every service detail page, used by llms-full.txt. */
export function serviceDetailsMd(locale: AppLocale) {
  return SERVICE_DETAILS()
    .map((service) => {
      const parts: Array<string> = [
        `## ${service.name}`,
        `Path: ${localizeUrl(`/services/${service.slug}`, { locale })}`,
        `### ${service.title}`,
        ...service.lead,
        `### ${service.problem.title}`,
        ...(service.problem.intro ? [service.problem.intro] : []),
        bullets(service.problem.points),
        ...(service.problem.closing ? [service.problem.closing] : []),
      ];

      for (const section of service.sections) {
        parts.push(`### ${section.title}`);
        if (section.intro) parts.push(section.intro);
        if (section.points) parts.push(bullets(section.points));
        for (const [index, group] of (section.groups ?? []).entries()) {
          parts.push(
            `#### ${section.numbered ? `${index + 1}. ` : ""}${group.title}`
          );
          if (group.body) parts.push(group.body);
          if (group.techs) {
            parts.push(
              group.techs
                .map((tech) => (typeof tech === "string" ? tech : tech.name))
                .join(", ")
            );
          }
          if (group.points) parts.push(bullets(group.points));
        }
        if (section.closing) parts.push(section.closing);
      }

      parts.push(`### ${msg.faq_title()}`);
      for (const faq of service.faqs) {
        parts.push(`**Q:** ${faq.q}`, `**A:** ${faq.a}`);
      }
      parts.push(`### ${service.cta.title}`, service.cta.body);

      return parts.join("\n\n");
    })
    .join("\n\n");
}

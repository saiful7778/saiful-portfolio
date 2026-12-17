import * as msg from "#paraglide/messages";
import { Link } from "@tanstack/react-router";
import { Lottie, LottieInteractions, lottieInView } from "lottie-react";
import { ArrowRight } from "lucide-react";
import { m } from "motion/react";

import type { Project } from "#/constant/contents/projects";
import { spring } from "#/lib/motion";

import { Spotlight } from "./fx/spotlight";
import { Card } from "./ui/card";
import { TechLogo } from "./ui/tech-logo";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      to="/work/$wordSlug"
      params={{ wordSlug: project.slug }}
      className="group block h-full rounded-2xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <m.div className="h-full" whileHover={{ y: -4 }} transition={spring}>
        <Spotlight className="h-full rounded-2xl">
          <Card className="h-full gap-0 overflow-hidden p-0 transition-colors duration-200 group-hover:border-foreground/60">
            <div className="border-b bg-muted/40 px-5 py-4">
              <ProjectGraphic lottieIconData={project.lottieIconData} />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="eyebrow">{project.kindLabel}</p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-balance">
                {project.title}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground text-pretty">
                {project.summary}
              </p>
              <p
                dir="ltr"
                className="mt-5 flex items-center gap-2 text-start text-xs text-muted-foreground rtl:text-right"
              >
                {project.stack.slice(0, 4).map((it, i) => {
                  const name = typeof it === "string" ? it : it.name;
                  const slug = typeof it === "string" ? null : it.slug;
                  return (
                    <span key={name} className="inline-flex items-center gap-1">
                      {slug && <TechLogo slug={slug} className="size-3" />}
                      {name}
                      {i < Math.min(project.stack.length, 4) - 1 && (
                        <span className="text-muted-foreground/50">·</span>
                      )}
                    </span>
                  );
                })}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-brand">
                {msg.project_read_case()}
                <ArrowRight
                  aria-hidden
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                />
              </span>
            </div>
          </Card>
        </Spotlight>
      </m.div>
    </Link>
  );
}

export function ProjectGraphic({ lottieIconData }: { lottieIconData: object }) {
  return (
    <div className="relative w-full h-24 max-h-24">
      <LottieInteractions interactions={[lottieInView()]}>
        <Lottie
          className="absolute inset-0 w-full h-full"
          src={lottieIconData}
          autoplay={false}
          loop
          renderer="svg"
        />
      </LottieInteractions>
    </div>
  );
}

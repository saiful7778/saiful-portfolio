import { Reveal } from "#/components/motion/reveal";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "#/components/ui/table";

import type { CaseStudySectionType } from "../caseStudy.schema";
import { ArchDiagram } from "./ArchDiagram";

export function ProseSection({
  title,
  paragraphs,
}: {
  title: string;
  paragraphs: Array<string>;
}) {
  return (
    <Reveal>
      <h2 className="mb-4 text-2xl font-semibold tracking-tight">{title}</h2>
      <div className="space-y-4 text-muted-foreground">
        {paragraphs.map((p) => (
          <p key={p.slice(0, 40)} className="text-pretty">
            {p}
          </p>
        ))}
      </div>
    </Reveal>
  );
}

export function ListSection({
  title,
  items,
}: {
  title: string;
  items: Array<string>;
}) {
  return (
    <Reveal>
      <h2 className="mb-4 text-2xl font-semibold tracking-tight">{title}</h2>
      <ul className="list-disc space-y-3 pl-5 text-muted-foreground marker:text-border">
        {items.map((it) => (
          <li key={it.slice(0, 40)} className="text-pretty">
            {it}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export function SectionBlock({ section }: { section: CaseStudySectionType }) {
  switch (section.type) {
    case "prose":
      return <ProseSection title={section.title} paragraphs={section.body} />;
    case "list":
      return (
        <Reveal>
          <h2 className="mb-4 text-2xl font-semibold tracking-tight">
            {section.title}
          </h2>
          {section.intro && (
            <p className="mb-3 text-muted-foreground text-pretty">
              {section.intro}
            </p>
          )}
          <ul className="list-disc space-y-3 pl-5 text-muted-foreground marker:text-border">
            {section.items.map((it) => (
              <li key={it.slice(0, 40)} className="text-pretty">
                {it}
              </li>
            ))}
          </ul>
        </Reveal>
      );
    case "code":
      return (
        <Reveal>
          <h2 className="mb-4 text-2xl font-semibold tracking-tight">
            {section.title}
          </h2>
          {section.intro && (
            <p className="mb-3 text-muted-foreground text-pretty">
              {section.intro}
            </p>
          )}
          <pre className="whitespace-pre-wrap wrap-break-word rounded-xl border bg-muted/40 p-4 text-sm leading-relaxed">
            <code className={`language-${section.language}`}>
              {section.code}
            </code>
          </pre>
          {section.caption && (
            <p className="mt-2 text-xs text-muted-foreground">
              {section.caption}
            </p>
          )}
        </Reveal>
      );
    case "architecture":
      return (
        <Reveal>
          <h2 className="mb-4 text-2xl font-semibold tracking-tight">
            {section.title}
          </h2>
          {section.intro && (
            <p className="mb-3 text-muted-foreground text-pretty">
              {section.intro}
            </p>
          )}
          <ArchDiagram name={section.diagram} />
          {section.caption && (
            <p className="mt-2 text-xs text-muted-foreground">
              {section.caption}
            </p>
          )}
        </Reveal>
      );
    case "decision":
      return (
        <section>
          <Reveal>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight">
              {section.title}
            </h2>
          </Reveal>
          <div className="space-y-8">
            {section.decisions.map((d) => (
              <Reveal key={d.title}>
                <div className="border-s-2 ps-5">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {d.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    <span className="font-medium text-foreground/90">
                      Chosen:{" "}
                    </span>
                    {d.chosen}
                  </p>
                  <p className="mt-2 text-muted-foreground">
                    <span className="font-medium text-foreground/90">
                      Why:{" "}
                    </span>
                    {d.why}
                  </p>
                  {d.alternatives && (
                    <p className="mt-2 text-muted-foreground">
                      <span className="font-medium text-foreground/90">
                        Alternatives:{" "}
                      </span>
                      {d.alternatives}
                    </p>
                  )}
                  {d.advantages && d.advantages.length > 0 && (
                    <p className="mt-2 text-muted-foreground">
                      <span className="font-medium text-foreground/90">
                        Advantages:{" "}
                      </span>
                      {d.advantages.join("; ")}
                    </p>
                  )}
                  {d.disadvantages && d.disadvantages.length > 0 && (
                    <p className="mt-2 text-muted-foreground">
                      <span className="font-medium text-foreground/90">
                        Disadvantages:{" "}
                      </span>
                      {d.disadvantages.join("; ")}
                    </p>
                  )}
                  {d.tradeoff && (
                    <p className="mt-3 text-[15px] text-muted-foreground">
                      <span className="font-medium text-brand">
                        Trade-off:{" "}
                      </span>
                      {d.tradeoff}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      );
    case "comparison":
      return (
        <Reveal>
          <h2 className="mb-4 text-2xl font-semibold tracking-tight">
            {section.title}
          </h2>
          {section.intro && (
            <p className="mb-3 text-muted-foreground text-pretty">
              {section.intro}
            </p>
          )}
          <div className="overflow-hidden rounded-md border">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  {section.columns.map((c) => (
                    <TableHead key={c} className="px-4 py-3 text-start">
                      {c}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {section.rows.map((row) => (
                  <TableRow key={row.join("|")}>
                    {row.map((cell) => (
                      <TableCell key={cell} className="px-4 py-3 align-top">
                        {cell}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Reveal>
      );
    case "callout":
      return (
        <Reveal>
          <div
            className={`rounded-2xl border p-5 ${section.tone === "warning" ? "border-amber-500/30 bg-amber-500/5" : "bg-muted/30"}`}
          >
            <p className="eyebrow mb-2">{section.title}</p>
            <p className="text-sm text-muted-foreground text-pretty">
              {section.body}
            </p>
          </div>
        </Reveal>
      );
  }
}

import * as msg from "#paraglide/messages";

export const FACTS: Array<{ title: string; body: string }> = [
  {
    title: msg.fact_1_title(),
    body: msg.fact_1_body(),
  },
  {
    title: msg.fact_2_title(),
    body: msg.fact_2_body(),
  },
  {
    title: msg.fact_3_title(),
    body: msg.fact_3_body(),
  },
  {
    title: msg.fact_4_title(),
    body: msg.fact_4_body(),
  },
];

export function factsMd() {
  return `### ${msg.fact_heading()}\n\n${FACTS.map(
    (f) => `- ${f.title}: ${f.body}`
  ).join("\n\n")}\n`;
}

import * as msg from "#paraglide/messages";

export const PRINCIPLES = (): Array<{ title: string; body: string }> => [
  { title: msg.principles_1_title(), body: msg.principles_1_body() },
  { title: msg.principles_2_title(), body: msg.principles_2_body() },
  { title: msg.principles_3_title(), body: msg.principles_3_body() },
  { title: msg.principles_4_title(), body: msg.principles_4_body() },
  { title: msg.principles_5_title(), body: msg.principles_5_body() },
];

export function principlesMd() {
  return [
    "### Principles",
    "",
    ...PRINCIPLES().map((p) => `- **${p.title}** ${p.body}`),
  ].join("\n");
}

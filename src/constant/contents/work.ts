import * as msg from "#paraglide/messages";

export const WORK_TIMELINE = (): Array<{
  title: string;
  period: string;
  body: string;
}> => [
  {
    title: msg.about_journey_1_title(),
    body: msg.about_journey_1_body(),
    period: msg.about_journey_1_period(),
  },
  {
    title: msg.about_journey_2_title(),
    body: msg.about_journey_2_body(),
    period: msg.about_journey_2_period(),
  },
  {
    title: msg.about_journey_3_title(),
    body: msg.about_journey_3_body(),
    period: msg.about_journey_3_period(),
  },
];

export function workTimeLineMd() {
  return `### Journey\n\n${WORK_TIMELINE()
    .map((t) => `- **${t.title}** (${t.period}): ${t.body}`)
    .join("\n")}`;
}

export const WORK_PROCESSES = (): Array<{
  step: string;
  title: string;
  body: string;
  output: string;
}> => [
  {
    step: msg.process_1_step(),
    title: msg.process_1_title(),
    body: msg.process_1_body(),
    output: msg.process_1_output(),
  },
  {
    step: msg.process_2_step(),
    title: msg.process_2_title(),
    body: msg.process_2_body(),
    output: msg.process_2_output(),
  },
  {
    step: msg.process_3_step(),
    title: msg.process_3_title(),
    body: msg.process_3_body(),
    output: msg.process_3_output(),
  },
  {
    step: msg.process_4_step(),
    title: msg.process_4_title(),
    body: msg.process_4_body(),
    output: msg.process_4_output(),
  },
  {
    step: msg.process_5_step(),
    title: msg.process_5_title(),
    body: msg.process_5_body(),
    output: msg.process_5_output(),
  },
];

export function workProcessesMd() {
  return `### How a project runs\n\n${WORK_PROCESSES()
    .map((p) => `${p.step}. **${p.title}**: ${p.body} (Output: ${p.output})`)
    .join("\n")}`;
}

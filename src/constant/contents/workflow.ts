import * as msg from "#paraglide/messages";

import { numbered } from "./md";

export const AI_WORKFLOW_STEPS: Array<string> = [
  msg.about_ai_step_1(),
  msg.about_ai_step_2(),
  msg.about_ai_step_3(),
  msg.about_ai_step_4(),
  msg.about_ai_step_5(),
  msg.about_ai_step_6(),
  msg.about_ai_step_7(),
];

export function aiWorkflowsMd() {
  return `### Working with AI\n\n${msg.about_ai_intro()}\n\n${numbered(
    AI_WORKFLOW_STEPS
  )}\n\n${msg.about_ai_closing()}\n`;
}

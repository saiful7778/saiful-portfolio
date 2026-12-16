import * as msg from "#paraglide/messages";

import { numbered } from "./md";

export const AI_WORKFLOW_STEPS: Array<string> = [
  msg.ai_workflow_steps_1(),
  msg.ai_workflow_steps_2(),
  msg.ai_workflow_steps_3(),
  msg.ai_workflow_steps_4(),
  msg.ai_workflow_steps_5(),
  msg.ai_workflow_steps_6(),
  msg.ai_workflow_steps_7(),
];

export function aiWorkflowsMd() {
  return `### Working with AI\n\n${msg.ai_workflow_intro()}\n\n${numbered(
    AI_WORKFLOW_STEPS
  )}\n\n${msg.ai_workflow_closing()}\n`;
}

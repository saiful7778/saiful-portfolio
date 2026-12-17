import * as msg from "#paraglide/messages";

import { bullets } from "./md";

export const LOOKING_FOR_ROLES = (): Array<string> => [
  msg.looking_for_roles_1(),
  msg.looking_for_roles_2(),
  msg.looking_for_roles_3(),
  msg.looking_for_roles_4(),
];

export const LOOKING_FOR_PROJECTS = (): Array<string> => [
  msg.looking_for_projects_1(),
  msg.looking_for_projects_2(),
];

export function lookingForsMd() {
  return `### ${msg.looking_for_heading()}\n\n${bullets(LOOKING_FOR_ROLES())}\n\n${bullets(LOOKING_FOR_PROJECTS())}\n\n${msg.looking_for_direction()}\n`;
}

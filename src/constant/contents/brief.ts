import * as msg from "#paraglide/messages";

import { numbered } from "./md";

export const BRIEFS: Array<string> = [
  msg.brief_1(),
  msg.brief_2(),
  msg.brief_3(),
  msg.brief_4(),
];

export function briefsMd() {
  return `### ${msg.brief_title()}\n\n${numbered(BRIEFS)}\n`;
}

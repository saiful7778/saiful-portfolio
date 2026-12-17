import * as msg from "#paraglide/messages";

import { bullets } from "./md";

export const GOOD_FITS = (): Array<string> => [
  msg.good_fit_1(),
  msg.good_fit_2(),
  msg.good_fit_3(),
  msg.good_fit_4(),
];

export function goodFitsMd() {
  return `### ${msg.good_fit_title()}\n\n${bullets(GOOD_FITS())}\n`;
}

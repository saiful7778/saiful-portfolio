import * as msg from "#paraglide/messages";

export const HERO_STATEMENTS = (): Array<string> => [
  msg.home_hero_statement_1(),
  msg.home_hero_statement_2(),
  msg.home_hero_statement_3(),
];

export function heroStatementsMd() {
  return `## ${msg.nav_home()}\n\n**${msg.site_heading()}**\n\n\n${HERO_STATEMENTS().join("\n\n\n")}\n`;
}

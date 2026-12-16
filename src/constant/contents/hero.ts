import * as msg from "#paraglide/messages";

export const HERO_STATEMENTS: Array<string> = [
  msg.hero_statement_1(),
  msg.hero_statement_2(),
  msg.hero_statement_3(),
];

export function heroStatementsMd() {
  return `## ${msg.nav_home()}\n\n**${msg.heading()}**\n\n\n${HERO_STATEMENTS.join("\n\n\n")}\n`;
}

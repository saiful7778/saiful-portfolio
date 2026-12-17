import * as msg from "#paraglide/messages";

export const FAQS = (): Array<{ q: string; a: string }> => [
  { q: msg.faq_1_question(), a: msg.faq_1_answer() },
  { q: msg.faq_2_question(), a: msg.faq_2_answer() },
  { q: msg.faq_3_question(), a: msg.faq_3_answer() },
  { q: msg.faq_4_question(), a: msg.faq_4_answer() },
  { q: msg.faq_5_question(), a: msg.faq_5_answer() },
  { q: msg.faq_6_question(), a: msg.faq_6_answer() },
  { q: msg.faq_7_question(), a: msg.faq_7_answer() },
];

export function faqsMd() {
  return `### ${msg.faq_title()}\n\n${FAQS()
    .map((f) => `**${f.q}** ${f.a}`)
    .join("\n\n")}\n`;
}

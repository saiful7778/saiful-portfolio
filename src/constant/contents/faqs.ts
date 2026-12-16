import * as msg from "#paraglide/messages";

export const FAQS: Array<{ q: string; a: string }> = [
  { q: msg.faq_1_q(), a: msg.faq_1_a() },
  { q: msg.faq_2_q(), a: msg.faq_2_a() },
  { q: msg.faq_3_q(), a: msg.faq_3_a() },
  { q: msg.faq_4_q(), a: msg.faq_4_a() },
  { q: msg.faq_5_q(), a: msg.faq_5_a() },
  { q: msg.faq_6_q(), a: msg.faq_6_a() },
  { q: msg.faq_7_q(), a: msg.faq_7_a() },
];

export function faqsMd() {
  return `### ${msg.faq_title()}\n\n${FAQS.map((f) => `**${f.q}** ${f.a}`).join(
    "\n\n"
  )}\n`;
}

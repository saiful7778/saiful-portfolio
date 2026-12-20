import { currentLocale } from "#/lib/i18n";
import type { AppLocale } from "#/lib/i18n";

const NUMBERING_SYSTEMS: Record<AppLocale, string> = {
  en: "latn",
  ar: "arab",
  fr: "latn",
} as const;

/** Formats a number using the active locale's numeral system. */
export function formatNumber(value: number): string {
  const locale = currentLocale();
  return new Intl.NumberFormat(locale, {
    numberingSystem: NUMBERING_SYSTEMS[locale],
  }).format(value);
}

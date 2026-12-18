import { TZDate } from "@date-fns/tz";
import { formatDate } from "date-fns";
import type { FormatOptions } from "date-fns";
import { ar, enUS, fr } from "date-fns/locale";

import type { AppLocale } from "#/lib/i18n";

const DEFAULT_TIMEZONE = "Asia/Dhaka";
const DATE_LOCALES = { en: enUS, ar, fr } as const;

/** Input accepted by the formatter. */
type DateInput = Date | string | number;

type DateLocale = (typeof DATE_LOCALES)[AppLocale];
type LocaleInput = AppLocale | DateLocale;

/** Accept either an app locale code or a date-fns locale object. */
function resolveLocale(locale?: LocaleInput): DateLocale | undefined {
  return typeof locale === "string" ? DATE_LOCALES[locale] : locale;
}

/**
 * Normalize a date input into a TZDate in the resolved timezone.
 * Falls back to DEFAULT_TIMEZONE when `timezone` is falsy.
 * @throws RangeError if the input cannot be parsed into a valid date.
 */
function toTZDate(dateValue: DateInput, timezone?: string | null): TZDate {
  const resolvedTz = timezone || DEFAULT_TIMEZONE;
  const date = dateValue instanceof Date ? dateValue : new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    throw new RangeError(
      `Invalid date input: ${String(dateValue)} (timezone: ${resolvedTz})`
    );
  }

  return new TZDate(date, resolvedTz);
}

/**
 * Formats a date value in a specific timezone.
 * @param dateValue - Date, ISO string, or Unix timestamp (ms)
 * @param formatStr - date-fns format pattern (e.g., "PPP p")
 * @param timezone  - IANA timezone identifier; falsy values fall back to DEFAULT_TIMEZONE
 * @param options   - Optional date-fns options; `locale` accepts an app locale code or a date-fns Locale
 */
export function formatDateTz(
  dateValue: DateInput,
  formatStr: string,
  timezone?: string | null,
  options?: Omit<FormatOptions, "locale"> & { locale?: LocaleInput }
): string {
  if (!formatStr) {
    throw new RangeError(
      "formatDateTz: formatStr is required and cannot be empty."
    );
  }

  return formatDate(toTZDate(dateValue, timezone), formatStr, {
    ...options,
    locale: resolveLocale(options?.locale),
  });
}

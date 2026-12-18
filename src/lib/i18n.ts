import type { locales } from "#paraglide/runtime";
import { getLocale, getTextDirection } from "#paraglide/runtime";

export type AppLocale = (typeof locales)[number];

export const localeMeta: Record<
  AppLocale,
  { label: string; short: string; ogLocale: string }
> = {
  en: { label: "English", short: "EN", ogLocale: "en_US" },
  ar: { label: "العربية", short: "عربي", ogLocale: "ar_AR" },
  fr: { label: "Français", short: "FR", ogLocale: "fr_FR" },
};

export const currentLocale = () => getLocale();
export const currentDir = () => getTextDirection(getLocale());
export const isRtl = () => currentDir() === "rtl";

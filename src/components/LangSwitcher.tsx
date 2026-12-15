import { locales, localizeHref } from "#paraglide/runtime";
import { useRouterState } from "@tanstack/react-router";
import { Languages } from "lucide-react";

import { currentLocale, localeMeta } from "#/lib/i18n";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

/**
 * Switches language with normal links (a full page load), so the server renders the whole page in the new language.
 * The router's pathname is already the canonical one ("/about"), so localizeHref() adds or removes the locale prefix.
 */
export function LangSwitcher() {
  const { pathname, searchStr, hash } = useRouterState({
    select: (s) => s.location,
  });
  const current = currentLocale();
  const hrefFor = (locale: (typeof locales)[number]) =>
    localizeHref(`${pathname}${searchStr}${hash ? `#${hash}` : ""}`, {
      locale,
    });

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={localeMeta[current].label}
        className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full border bg-card/70 text-sm font-medium text-muted-foreground shadow-sm outline-none backdrop-blur-md transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:px-3.5"
      >
        <Languages size={16} strokeWidth={1.75} aria-hidden />
        <span className="hidden sm:inline">{localeMeta[current].label}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-auto min-w-40">
        <DropdownMenuRadioGroup value={current}>
          {locales.map((locale) => (
            <DropdownMenuRadioItem
              key={locale}
              value={locale}
              render={
                <a href={hrefFor(locale)} hrefLang={locale} lang={locale} />
              }
            >
              {localeMeta[locale].label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

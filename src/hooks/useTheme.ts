import { createContext, use } from "react";

export type Theme = "dark" | "light" | "system";

export const ThemeContext = createContext<{
  theme: Theme;
  setTheme: (t: Theme) => void;
}>({
  theme: "system",
  setTheme: () => {},
});

export function isDark(theme: Theme) {
  if (theme === "dark") return true;
  if (theme !== "system") return false;
  if (typeof matchMedia === "undefined") return false; // SSR
  return matchMedia("(prefers-color-scheme: dark)").matches;
}

export function useTheme() {
  return use(ThemeContext);
}

import type { ReactNode } from "react";
import { useEffect, useState } from "react";

import { ThemeContext } from "#/hooks/useTheme";
import type { Theme } from "#/hooks/useTheme";

// Self-contained so its source can be inlined before hydration without a runtime dependency.
function applyTheme(theme: Theme) {
  const dark =
    theme === "dark" ||
    (theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.classList.toggle("light", !dark);
  document.documentElement.style.colorScheme = dark ? "dark" : "light";
}

// Applies the stored theme before paint; generated from applyTheme so the two cannot drift.
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"&&t!=="system")t="system";(${applyTheme})(t)}catch(e){}})();`;

type ThemeProviderProps = { children: ReactNode };

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "system";
    try {
      const t = localStorage.getItem("theme");
      if (t === "light" || t === "dark" || t === "system") return t;
    } catch {}
    return "system";
  });

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (theme !== "system") return;
    const media = matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyTheme("system");
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [theme]);

  const saveTheme = (next: Theme) => {
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  };

  return (
    <ThemeContext value={{ theme, setTheme: saveTheme }}>
      <script
        suppressHydrationWarning
        // eslint-disable-next-line @eslint-react/dom-no-dangerously-set-innerhtml
        dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }}
      />
      {children}
    </ThemeContext>
  );
}

import * as msg from "#paraglide/messages";
import { Moon, Sun } from "lucide-react";
import { AnimatePresence, m } from "motion/react";

import { Button } from "#/components/ui/button";
import { isDark, useTheme } from "#/hooks/useTheme";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const dark = isDark(theme);

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={
        dark ? msg.common_theme_to_light() : msg.common_theme_to_dark()
      }
      className="size-11 rounded-full"
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={dark ? "sun" : "moon"}
          initial={{ rotate: -80, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 80, opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.22 }}
          className="flex"
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </m.span>
      </AnimatePresence>
    </Button>
  );
}

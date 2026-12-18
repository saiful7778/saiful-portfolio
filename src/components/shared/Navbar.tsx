import { useState } from "react";

import * as msg from "#paraglide/messages";
import { Link, useLocation } from "@tanstack/react-router";
import { cn } from "cn";
import {
  Briefcase,
  House,
  Layers,
  Menu,
  Rocket,
  User,
  Wrench,
  X,
} from "lucide-react";
import { m } from "motion/react";
import type { Variants } from "motion/react";

import { ease, spring } from "#/lib/motion";

import { LangSwitcher } from "../LangSwitcher";
import { ThemeToggle } from "../ThemeToggle";

const nav = [
  { to: "/", icon: House, label: () => msg.nav_home() },
  { to: "/works", icon: Briefcase, label: () => msg.nav_work() },
  { to: "/services", icon: Wrench, label: () => msg.nav_services() },
  { to: "/about", icon: User, label: () => msg.nav_about() },
  { to: "/stack", icon: Layers, label: () => msg.nav_stack() },
] as const;

const drop: Variants = {
  hidden: { opacity: 0, y: -26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

function isActive(pathname: string, to: string) {
  return to === "/" ? pathname === "/" : pathname.startsWith(to);
}

/**
 * Floating navbar: desktop = hover-expanding icon pill; tablet/mobile = menu button + panel.
 * The highlight behind the active icon is one shared element (layoutId), so it glides between pages.
 */
export function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <m.header
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
      }}
      className="pointer-events-none fixed inset-x-0 top-3 z-50 flex items-center justify-between px-3 md:grid md:grid-cols-[1fr_auto_1fr] md:px-6"
    >
      <div className="hidden md:block" />

      <div className="pointer-events-auto relative flex items-center gap-2">
        <m.button
          type="button"
          variants={drop}
          aria-label={msg.nav_main_label()}
          aria-expanded={open}
          aria-controls="nav-panel"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-full border bg-card/70 text-foreground shadow-sm backdrop-blur-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 md:hidden"
        >
          {open ? (
            <X size={18} strokeWidth={1.75} />
          ) : (
            <Menu size={18} strokeWidth={1.75} />
          )}
        </m.button>

        {open && (
          <div
            id="nav-panel"
            className="absolute left-0 top-14 min-w-48 rounded-2xl border bg-card/95 p-2 shadow-lg backdrop-blur-md md:hidden"
          >
            {nav.map((item) => {
              const Icon = item.icon;
              const label = item.label();
              const active = isActive(pathname, item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50",
                    active
                      ? "bg-foreground/10 text-foreground"
                      : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                  )}
                >
                  <Icon size={18} strokeWidth={1.75} />
                  <span>{label}</span>
                </Link>
              );
            })}
          </div>
        )}

        <m.nav
          variants={drop}
          aria-label={msg.nav_main_label()}
          className="group/nav hidden items-center gap-1 rounded-full border bg-card/70 p-1.5 shadow-sm backdrop-blur-md md:flex"
        >
          {nav.map((item) => {
            const Icon = item.icon;
            const label = item.label();
            const active = isActive(pathname, item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-label={label}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex h-10 items-center gap-0 overflow-hidden rounded-full px-3 outline-none transition-[max-width,gap,color] duration-200 focus-visible:ring-[3px] focus-visible:ring-ring/50",
                  "max-w-10 [@media(hover:hover)]:group-hover/nav:max-w-40 [@media(hover:hover)]:group-hover/nav:gap-2",
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {active && (
                  <m.span
                    layoutId="nav-active"
                    transition={spring}
                    className="absolute inset-0 rounded-full bg-foreground/10 ring-1 ring-border"
                  />
                )}
                <Icon
                  size={18}
                  strokeWidth={1.75}
                  className="relative shrink-0"
                />
                <span className="relative max-w-0 whitespace-nowrap text-sm opacity-0 transition-[max-width,opacity] duration-200 [@media(hover:hover)]:group-hover/nav:max-w-24 [@media(hover:hover)]:group-hover/nav:opacity-100">
                  {label}
                </span>
              </Link>
            );
          })}
        </m.nav>

        <m.div
          variants={drop}
          whileHover={{ scale: 1.035 }}
          whileTap={{ scale: 0.97 }}
          transition={spring}
        >
          <Link
            to="/contact"
            aria-label={msg.nav_start()}
            className="group flex h-13 items-center rounded-full border bg-primary p-1.5 text-sm font-medium text-primary-foreground shadow-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:ps-1.5 sm:pe-5 gap-1.5 sm:gap-2.5"
          >
            <span className="inline-flex size-9 items-center justify-center rounded-full bg-background text-foreground sm:size-10">
              <Rocket size={17} strokeWidth={1.75} />
            </span>
            <span>{msg.nav_start()}</span>
          </Link>
        </m.div>
      </div>

      <m.div
        variants={drop}
        className="pointer-events-auto flex items-center gap-2 justify-self-end"
      >
        <LangSwitcher />
        <ThemeToggle />
      </m.div>
    </m.header>
  );
}

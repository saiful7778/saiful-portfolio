import { useState } from "react";
import type { ReactNode } from "react";

import * as msg from "#paraglide/messages";
import { Link, useLocation } from "@tanstack/react-router";
import { cn } from "cn";
import {
  ArrowRight,
  BookOpenText,
  Briefcase,
  House,
  Layers,
  Menu,
  Rocket,
  User,
  Wrench,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { m } from "motion/react";
import type { Variants } from "motion/react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "#/components/ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "#/components/ui/navigation-menu";
import { CASE_STUDIES } from "#/constant/contents/case-studies";
import { PROJECTS } from "#/constant/contents/projects";
import { SERVICES } from "#/constant/contents/services";
import { ease, spring } from "#/lib/motion";

import { LangSwitcher } from "../LangSwitcher";
import { ThemeToggle } from "../ThemeToggle";
import { Separator } from "../ui/separator";

const drop: Variants = {
  hidden: { opacity: 0, y: -26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

function isActive(pathname: string, to: string) {
  return to === "/" ? pathname === "/" : pathname.startsWith(to);
}

// Compact icon pill: the whole pill expands its labels on hover. Expanding only under hover devices keeps touch layouts from sticking open.
function NavLink({
  to,
  icon: Icon,
  label,
  active,
  pinned,
}: {
  to: string;
  icon: LucideIcon;
  label: string;
  active: boolean;
  pinned: boolean;
}) {
  return (
    <Link
      to={to}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative flex h-10 items-center overflow-hidden rounded-full px-3 outline-none transition-[gap,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "text-muted-foreground hover:text-foreground aria-[current=page]:bg-foreground/10 aria-[current=page]:text-foreground aria-[current=page]:ring-1 aria-[current=page]:ring-border",
        pinned ? "gap-2" : "gap-0 [@media(hover:hover)]:group-hover/nav:gap-2"
      )}
    >
      <Icon size={18} strokeWidth={1.75} className="relative shrink-0" />
      <span
        className={cn(
          "grid grid-cols-[0fr] opacity-0 transition-[grid-template-columns,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover/nav:grid-cols-[1fr] [@media(hover:hover)]:group-hover/nav:opacity-100",
          pinned && "grid-cols-[1fr] opacity-100"
        )}
      >
        <span className="min-w-0 overflow-hidden whitespace-nowrap text-sm">
          {label}
        </span>
      </span>
    </Link>
  );
}

function NavTrigger({
  to,
  icon: Icon,
  label,
  active,
  pinned,
}: {
  to: string;
  icon: LucideIcon;
  label: string;
  active: boolean;
  pinned: boolean;
}) {
  return (
    <NavigationMenuTrigger
      data-menu={to}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative flex h-10 items-center overflow-hidden rounded-full px-3 outline-none transition-[gap,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "text-muted-foreground hover:text-foreground aria-[current=page]:bg-foreground/10 aria-[current=page]:text-foreground aria-[current=page]:ring-1 aria-[current=page]:ring-border",
        // The primitive's trigger gives every item a filled hover/open state; this nav signals state with text colour + the ring instead.
        "group/navigation-menu-trigger hover:bg-transparent focus:bg-transparent data-popup-open:bg-transparent data-popup-open:hover:bg-transparent data-open:bg-transparent data-open:hover:bg-transparent data-open:focus:bg-transparent",
        // The chevron collapses with the label instead of popping in.
        "[&>svg:last-child]:ml-0 [&>svg:last-child]:w-0 [&>svg:last-child]:opacity-0 [&>svg:last-child]:transition-[width,margin-left,opacity] [&>svg:last-child]:duration-300 [&>svg:last-child]:ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover/nav:[&>svg:last-child]:ml-1 [@media(hover:hover)]:group-hover/nav:[&>svg:last-child]:w-3 [@media(hover:hover)]:group-hover/nav:[&>svg:last-child]:opacity-100",
        // While a menu is open the pill stays expanded, so it does not collapse when the pointer leaves the pill for the popup.
        pinned
          ? "gap-2 [&>svg:last-child]:ml-1 [&>svg:last-child]:w-3 [&>svg:last-child]:opacity-100"
          : "gap-0 [@media(hover:hover)]:group-hover/nav:gap-2"
      )}
    >
      <Icon size={18} strokeWidth={1.75} className="relative shrink-0" />
      <span
        className={cn(
          "grid grid-cols-[0fr] opacity-0 transition-[grid-template-columns,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover/nav:grid-cols-[1fr] [@media(hover:hover)]:group-hover/nav:opacity-100",
          pinned && "grid-cols-[1fr] opacity-100"
        )}
      >
        <span className="min-w-0 overflow-hidden whitespace-nowrap text-sm">
          {label}
        </span>
      </span>
    </NavigationMenuTrigger>
  );
}

function MobileItem({
  to,
  icon: Icon,
  label,
  active,
}: {
  to: string;
  icon: LucideIcon;
  label: string;
  active: boolean;
}) {
  return (
    <DropdownMenuItem
      render={<Link to={to} />}
      className={cn(
        "gap-3 px-3 py-2.5",
        active && "bg-foreground/10 text-foreground"
      )}
    >
      <Icon size={18} strokeWidth={1.75} />
      <span>{label}</span>
    </DropdownMenuItem>
  );
}

function MobileSub({
  to,
  icon: Icon,
  label,
  allLabel,
  active,
  children,
}: {
  to: string;
  icon: LucideIcon;
  label: string;
  allLabel: string;
  active: boolean;
  children: ReactNode;
}) {
  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger
        className={cn(
          "gap-3 px-3 py-2.5",
          active && "bg-foreground/10 text-foreground"
        )}
      >
        <Icon size={18} strokeWidth={1.75} />
        <span>{label}</span>
      </DropdownMenuSubTrigger>
      <DropdownMenuSubContent className="w-auto min-w-56 bg-popover">
        {children}
        <DropdownMenuItem
          className="mt-1 justify-between border-t py-2 text-xs font-medium text-muted-foreground"
          render={<Link to={to} />}
        >
          {allLabel}
          <ArrowRight className="rtl:-scale-x-100" />
        </DropdownMenuItem>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  );
}

/**
 * Floating navbar: desktop = icon pill that expands on hover and keeps expanding while a menu is open; tablet/mobile = menu button + panel.
 */
export function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  // Controlled so a menu closes after its link navigates: the path it was opened on is part of the value.
  const [menu, setMenu] = useState<{ value: string; path: string } | null>(
    null
  );
  const openMenu = menu && menu.path === pathname ? menu.value : null;
  const pinned = openMenu !== null;

  // Expanding the pill shifts the open trigger out from under the pointer, so base-ui asks to close the popup mid-animation. Ignore that close while the pointer is still inside the pill or the popup itself.
  function pointerStaysInMenu(event: MouseEvent) {
    const { clientX: x, clientY: y } = event;
    const item = document
      .elementFromPoint(x, y)
      ?.closest('[data-slot="navigation-menu-item"]');
    if (item) {
      return (
        item.querySelector("[data-menu]")?.getAttribute("data-menu") ===
        openMenu
      );
    }
    const inside = (el: Element | null) => {
      const r = el?.getBoundingClientRect();
      return !!r && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
    };
    return (
      inside(document.querySelector('[data-slot="navigation-menu"]')) ||
      inside(document.querySelector('[data-slot="navigation-menu-content"]'))
    );
  }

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
        <m.div variants={drop} className="md:hidden">
          <DropdownMenu open={open} onOpenChange={setOpen}>
            <DropdownMenuTrigger
              aria-label={msg.nav_main_label()}
              className="flex h-11 w-11 items-center justify-center rounded-full border bg-card/70 text-foreground shadow-sm backdrop-blur-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              {open ? (
                <X size={18} strokeWidth={1.75} />
              ) : (
                <Menu size={18} strokeWidth={1.75} />
              )}
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              sideOffset={8}
              className="w-auto min-w-52 bg-popover p-1.5"
            >
              <MobileItem
                to="/"
                icon={House}
                label={msg.nav_home()}
                active={isActive(pathname, "/")}
              />
              <MobileSub
                to="/works"
                icon={Briefcase}
                label={msg.nav_work()}
                allLabel={msg.nav_work_all()}
                active={isActive(pathname, "/works")}
              >
                {PROJECTS.map((p) => (
                  <DropdownMenuItem
                    key={p.slug}
                    className="py-2"
                    render={
                      <Link
                        to="/works/$wordSlug"
                        params={{ wordSlug: p.slug }}
                      />
                    }
                  >
                    {p.title}
                  </DropdownMenuItem>
                ))}
              </MobileSub>
              <MobileSub
                to="/case-studies"
                icon={BookOpenText}
                label={msg.nav_case_studies()}
                allLabel={msg.nav_case_studies_all()}
                active={isActive(pathname, "/case-studies")}
              >
                {CASE_STUDIES.slice(0, 6).map((c) => (
                  <DropdownMenuItem
                    key={c.slug}
                    className="py-2"
                    render={
                      <Link
                        to="/case-studies/$slug"
                        params={{ slug: c.slug }}
                      />
                    }
                  >
                    {c.title}
                  </DropdownMenuItem>
                ))}
              </MobileSub>
              <MobileSub
                to="/services"
                icon={Wrench}
                label={msg.nav_services()}
                allLabel={msg.nav_services_all()}
                active={isActive(pathname, "/services")}
              >
                {SERVICES().map(({ id, slug, title, icon: Icon }) =>
                  slug ? (
                    <DropdownMenuItem
                      key={id}
                      className="py-2"
                      render={
                        <Link
                          to="/services/$serviceSlug"
                          params={{ serviceSlug: slug }}
                        />
                      }
                    >
                      <Icon
                        className="text-muted-foreground"
                        strokeWidth={1.75}
                      />
                      <span>{title}</span>
                    </DropdownMenuItem>
                  ) : null
                )}
              </MobileSub>
              <MobileItem
                to="/about"
                icon={User}
                label={msg.nav_about()}
                active={isActive(pathname, "/about")}
              />
              <MobileItem
                to="/stack"
                icon={Layers}
                label={msg.nav_stack()}
                active={isActive(pathname, "/stack")}
              />
            </DropdownMenuContent>
          </DropdownMenu>
        </m.div>

        <m.nav
          variants={drop}
          aria-label={msg.nav_main_label()}
          className="group/nav hidden items-center rounded-full border bg-card/50 p-1.5 shadow-sm backdrop-blur-lg md:flex"
        >
          <NavigationMenu
            className="max-w-none flex-none"
            value={openMenu}
            onValueChange={(value, details) => {
              if (
                value === null &&
                details.reason === "trigger-hover" &&
                pointerStaysInMenu(details.event)
              ) {
                return;
              }
              setMenu(value === null ? null : { value, path: pathname });
            }}
          >
            <NavigationMenuList className="relative gap-1">
              <NavigationMenuItem value="/">
                <NavLink
                  to="/"
                  icon={House}
                  label={msg.nav_home()}
                  active={isActive(pathname, "/")}
                  pinned={pinned}
                />
              </NavigationMenuItem>

              <NavigationMenuItem value="/works">
                <NavTrigger
                  to="/works"
                  icon={Briefcase}
                  label={msg.nav_work()}
                  active={isActive(pathname, "/works")}
                  pinned={pinned}
                />
                <NavigationMenuContent className="w-72">
                  <WorksMenu />
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem value="/case-studies">
                <NavTrigger
                  to="/case-studies"
                  icon={BookOpenText}
                  label={msg.nav_case_studies()}
                  active={isActive(pathname, "/case-studies")}
                  pinned={pinned}
                />
                <NavigationMenuContent className="w-80">
                  <CaseStudiesMenu />
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem value="/services">
                <NavTrigger
                  to="/services"
                  icon={Wrench}
                  label={msg.nav_services()}
                  active={isActive(pathname, "/services")}
                  pinned={pinned}
                />
                <NavigationMenuContent className="w-72">
                  <ServicesMenu />
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem value="/about">
                <NavLink
                  to="/about"
                  icon={User}
                  label={msg.nav_about()}
                  active={isActive(pathname, "/about")}
                  pinned={pinned}
                />
              </NavigationMenuItem>

              <NavigationMenuItem value="/stack">
                <NavLink
                  to="/stack"
                  icon={Layers}
                  label={msg.nav_stack()}
                  active={isActive(pathname, "/stack")}
                  pinned={pinned}
                />
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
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

function WorksMenu() {
  return (
    <div className="grid" dir="ltr">
      {PROJECTS.map((p) => (
        <NavigationMenuLink
          key={p.slug}
          render={<Link to="/works/$wordSlug" params={{ wordSlug: p.slug }} />}
        >
          <Briefcase
            className="shrink-0 text-muted-foreground"
            strokeWidth={1.75}
          />
          <span className="line-clamp-2">{p.title}</span>
        </NavigationMenuLink>
      ))}
      <Separator className="h-px my-1" />
      <NavigationMenuLink
        render={<Link to="/works" />}
        className="justify-between hover:text-foreground text-xs font-medium text-muted-foreground"
      >
        {msg.nav_work_all()}
        <ArrowRight />
      </NavigationMenuLink>
    </div>
  );
}

function CaseStudiesMenu() {
  return (
    <div className="grid" dir="ltr">
      {CASE_STUDIES.slice(0, 6).map((c) => (
        <NavigationMenuLink
          key={c.slug}
          render={<Link to="/case-studies/$slug" params={{ slug: c.slug }} />}
        >
          <BookOpenText
            className="shrink-0 text-muted-foreground"
            strokeWidth={1.75}
          />
          <span className="line-clamp-2">{c.title}</span>
        </NavigationMenuLink>
      ))}
      <Separator className="h-px my-1" />
      <NavigationMenuLink
        render={<Link to="/case-studies" />}
        className="justify-between hover:text-foreground text-xs font-medium text-muted-foreground"
      >
        {msg.nav_case_studies_all()}
        <ArrowRight />
      </NavigationMenuLink>
    </div>
  );
}

function ServicesMenu() {
  return (
    <div className="grid">
      {SERVICES().map(({ id, slug, title, icon: Icon }) =>
        slug ? (
          <NavigationMenuLink
            key={id}
            render={
              <Link
                to="/services/$serviceSlug"
                params={{ serviceSlug: slug }}
              />
            }
          >
            <Icon
              className="shrink-0 text-muted-foreground"
              strokeWidth={1.75}
            />
            <span>{title}</span>
          </NavigationMenuLink>
        ) : null
      )}
      <Separator className="h-px my-1" />
      <NavigationMenuLink
        render={<Link to="/services" />}
        className="justify-between text-xs font-medium text-muted-foreground"
      >
        {msg.nav_services_all()}
        <ArrowRight className="rtl:-scale-x-100" />
      </NavigationMenuLink>
    </div>
  );
}

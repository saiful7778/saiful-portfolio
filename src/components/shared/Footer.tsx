import * as msg from "#paraglide/messages";
import { Link } from "@tanstack/react-router";

import { GithubIcon } from "#/assets/icons/github-icon";
import { LinkedinIcon } from "#/assets/icons/linkedin-icon";
import { XIcon } from "#/assets/icons/x-icon";
import { TextAnimate } from "#/components/ui/text-animate";
import { DEV_TO_URL, GITHUB_URL, LINKEDIN_URL, PAGES, X_URL } from "#/constant";
import { currentLocale } from "#/lib/i18n";
import { formatDateTz } from "#/utils/formatDate";

import { TechLogo } from "../ui/tech-logo";

const social = [
  { label: "GitHub", href: GITHUB_URL, Icon: GithubIcon },
  { label: "LinkedIn", href: LINKEDIN_URL, Icon: LinkedinIcon },
  { label: "X", href: X_URL, Icon: XIcon },
] as const;

export function Footer() {
  const year = formatDateTz(__BUILD_TIME__, "yyyy", undefined, {
    locale: currentLocale(),
  });

  const nav = PAGES();

  return (
    <footer className="mt-12 border-t border-border">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <TextAnimate
            by="word"
            animation="blurIn"
            once
            className="text-base font-semibold tracking-tight"
          >
            {msg.site_name()}
          </TextAnimate>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            {`${msg.site_role()}. ${msg.footer_blurb()}`}
          </p>

          <ul className="mt-6 flex items-center gap-2">
            {social.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:border-brand/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
            <li>
              <a
                href={DEV_TO_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Dev.to"
                className="flex size-10 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:border-brand/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <TechLogo slug="devdotto" />
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">{msg.footer_pages()}</p>
          <ul className="space-y-2.5">
            {nav.map((p) => (
              <li key={p.path}>
                <Link
                  to={p.path}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="wrap flex flex-wrap items-center justify-between gap-2 py-6 text-xs text-muted-foreground">
          <p>{`© ${year} ${msg.site_name()}`}</p>
          <p>{msg.footer_built_with()}</p>
        </div>
      </div>
    </footer>
  );
}

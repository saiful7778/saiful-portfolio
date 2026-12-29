import * as msg from "#paraglide/messages";
import { Link } from "@tanstack/react-router";

import { GithubIcon } from "#/assets/icons/github-icon";
import { InstagramIcon } from "#/assets/icons/instagram-icon";
import { LinkedinIcon } from "#/assets/icons/linkedin-icon";
import { WhatsappIcon } from "#/assets/icons/whatsapp-icon";
import { XIcon } from "#/assets/icons/x-icon";
import { TextAnimate } from "#/components/ui/text-animate";
import {
  DEV_TO_URL,
  GITHUB_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  LOCATION,
  MEDIUM_URL,
  PAGES,
  PERSONAL_PHONE,
  WHATSAPP_URL,
  X_URL,
} from "#/constant";
import { env } from "#/lib/env";
import { currentLocale } from "#/lib/i18n";
import { formatDateTz } from "#/utils/formatDate";

const social = [
  { label: "GitHub", href: GITHUB_URL, Icon: GithubIcon },
  { label: "LinkedIn", href: LINKEDIN_URL, Icon: LinkedinIcon },
  { label: "WhatsApp", href: WHATSAPP_URL, Icon: WhatsappIcon },
  { label: "X", href: X_URL, Icon: XIcon },
  { label: "Instagram", href: INSTAGRAM_URL, Icon: InstagramIcon },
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

          <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
            <li>
              <a
                href={`mailto:${env.VITE_SUPPORT_MAIL}`}
                className="transition-colors hover:text-foreground"
              >
                {env.VITE_SUPPORT_MAIL}
              </a>
            </li>
            <li>
              <a
                href={`tel:${PERSONAL_PHONE}`}
                className="transition-colors hover:text-foreground"
              >
                {PERSONAL_PHONE}
              </a>
            </li>
            <li>{LOCATION}</li>
          </ul>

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
                <svg
                  fill="var(--muted-foreground)"
                  role="img"
                  viewBox="0 0 24 24"
                  className="size-4"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <title>dev.to</title>
                  <path d="M7.42 10.05c-.18-.16-.46-.23-.84-.23H6l.02 2.44.04 2.45.56-.02c.41 0 .63-.07.83-.26.24-.24.26-.36.26-2.2 0-1.91-.02-1.96-.29-2.18zM0 4.94v14.12h24V4.94H0zM8.56 15.3c-.44.58-1.06.77-2.53.77H4.71V8.53h1.4c1.67 0 2.16.18 2.6.9.27.43.29.6.32 2.57.05 2.23-.02 2.73-.47 3.3zm5.09-5.47h-2.47v1.77h1.52v1.28l-.72.04-.75.03v1.77l1.22.03 1.2.04v1.28h-1.6c-1.53 0-1.6-.01-1.87-.3l-.3-.28v-3.16c0-3.02.01-3.18.25-3.48.23-.31.25-.31 1.88-.31h1.64v1.3zm4.68 5.45c-.17.43-.64.79-1 .79-.18 0-.45-.15-.67-.39-.32-.32-.45-.63-.82-2.08l-.9-3.39-.45-1.67h.76c.4 0 .75.02.75.05 0 .06 1.16 4.54 1.26 4.83.04.15.32-.7.73-2.3l.66-2.52.74-.04c.4-.02.73 0 .73.04 0 .14-1.67 6.38-1.8 6.68z" />
                </svg>
              </a>
            </li>
            <li>
              <a
                href={MEDIUM_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Medium"
                className="flex size-10 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:border-brand/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <svg
                  fill="var(--muted-foreground)"
                  role="img"
                  viewBox="0 0 24 24"
                  className="size-4"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <title>Medium</title>
                  <path d="M4.21 0A4.201 4.201 0 0 0 0 4.21v15.58A4.201 4.201 0 0 0 4.21 24h15.58A4.201 4.201 0 0 0 24 19.79v-1.093c-.137.013-.278.02-.422.02-2.577 0-4.027-2.146-4.09-4.832a7.592 7.592 0 0 1 .022-.708c.093-1.186.475-2.241 1.105-3.022a3.885 3.885 0 0 1 1.395-1.1c.468-.237 1.127-.367 1.664-.367h.023c.101 0 .202.004.303.01V4.211A4.201 4.201 0 0 0 19.79 0Zm.198 5.583h4.165l3.588 8.435 3.59-8.435h3.864v.146l-.019.004c-.705.16-1.063.397-1.063 1.254h-.003l.003 10.274c.06.676.424.885 1.063 1.03l.02.004v.145h-4.923v-.145l.019-.005c.639-.144.994-.353 1.054-1.03V7.267l-4.745 11.15h-.261L6.15 7.569v9.445c0 .857.358 1.094 1.063 1.253l.02.004v.147H4.405v-.147l.019-.004c.705-.16 1.065-.397 1.065-1.253V6.987c0-.857-.358-1.094-1.064-1.254l-.018-.004zm19.25 3.668c-1.086.023-1.733 1.323-1.813 3.124H24V9.298a1.378 1.378 0 0 0-.342-.047Zm-1.862 3.632c-.1 1.756.86 3.239 2.204 3.634v-3.634z" />
                </svg>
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

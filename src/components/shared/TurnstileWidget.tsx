import { useEffect, useRef } from "react";

import { env } from "#/lib/env";
import { currentLocale } from "#/lib/i18n";
import { loadTurnstileScript } from "#/lib/turnstile";

interface TurnstileWidgetProps {
  /** Turnstile action; siteverify must be configured with the same value. */
  action: string;
  onToken: (token: string | undefined) => void;
}

/**
 * Renders a Cloudflare Turnstile widget when a site key is configured.
 *
 * The parent keeps the token single-use by remounting this component after
 * every submit (see `useTurnstile`).
 */
export function TurnstileWidget({ action, onToken }: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const siteKey = env.VITE_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!siteKey) return;

    let widgetId: string | undefined;
    let cancelled = false;

    void loadTurnstileScript()
      .then(() => {
        if (cancelled || !containerRef.current) return;

        widgetId = window.turnstile?.render(containerRef.current, {
          sitekey: siteKey,
          action,
          language: currentLocale(),
          callback: (token) => onToken(token),
          "expired-callback": () => onToken(undefined),
          "error-callback": () => onToken(undefined),
        });
      })
      .catch(() => onToken(undefined));

    return () => {
      cancelled = true;
      if (widgetId) window.turnstile?.remove(widgetId);
    };
  }, [siteKey, action, onToken]);

  if (!siteKey) return null;

  return <div ref={containerRef} />;
}

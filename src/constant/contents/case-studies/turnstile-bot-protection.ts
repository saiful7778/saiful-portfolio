import shieldCheckAnim from "#/assets/lottie/shield-check.json";

import type { CaseStudy } from "./types";

export const turnstileBotProtection: CaseStudy = {
  slug: "turnstile-bot-protection",
  lottieIconData: shieldCheckAnim,
  title: "Layered Bot Protection on a Public Contact Form",
  summary:
    "Protecting an SSR contact form with Cloudflare Turnstile, a honeypot, fill-time, duplicate and rate-limit checks, with verdicts decided on the server.",
  category: "Security and Abuse Prevention",
  categoryId: "security-and-abuse-prevention",
  caseStudyType: "Implementation",
  technologies: [
    { name: "Cloudflare Turnstile", slug: "cloudflare" },
    { name: "Cloudflare Workers", slug: "cloudflareworkers" },
    { name: "TanStack Start", slug: "tanstack" },
    { name: "React", slug: "react" },
    { name: "Zod", slug: "zod" },
    { name: "Drizzle ORM", slug: "drizzle" },
    { name: "TypeScript", slug: "typescript" },
  ],
  relatedProjects: [],
  tldr: {
    problem:
      "The contact form is public, unauthenticated and sends mail, so it is a direct target for spam and for using the inbox as an amplifier.",
    solution:
      "A Cloudflare Turnstile challenge on the client, verified server-side, backed by a honeypot, a minimum fill time, duplicate detection and a per-submitter hourly cap.",
    decision:
      "Every bot signal is evaluated on the server and failures are recorded with a reason; flagged submissions are stored but never trigger mail, and real visitors never get stuck behind a captcha that cannot be verified.",
    outcome:
      "A form that costs a spammer a real challenge to reach the inbox, while genuine submissions either go through silently or get an explicit retryable error.",
  },
  context: [
    "The form runs inside a TanStack Start app on Cloudflare Workers. Every accepted submission queues a confirmation mail to the sender, so the endpoint can be used to send mail to arbitrary addresses if it stays open.",
    "Turnstile is the platform-native challenge: no user puzzle in the common case, and the site key plus secret key are already managed as Worker bindings.",
    "The form has no accounts, so identity is just an email address typed into a field.",
  ],
  problem: [
    "An unprotected public form can be scripted for spam, phishing links or mail-bombing a third party by submitting with their address.",
    "Client-side checks alone are decoration: the same endpoint accepts raw HTTP calls.",
    "A hard reject on every suspicious signal tells the sender exactly what was detected and invites tuning.",
    "Aggressive captchas hurt real visitors, especially on shared networks and older devices.",
    "Tokens are single-use, so a retry after a validation error or network failure cannot reuse the previous one.",
  ],
  investigation: [
    "Split signals by cost and confidence: a filled honeypot is conclusive proof of a script; a 2-second fill is strong evidence; a missing or invalid token means the challenge was not solved; per-submitter volume is only a soft limit.",
    "Decided the trust boundary sits on the server: the client may collect a token, but only the server calls siteverify and only the server decides `isBot`.",
    "Checked what the siteverify response actually gives back. `success: true` alone is not enough: the action and hostname tie the token to this widget on this domain.",
    "Considered image captchas and invisible reCAPTCHA, but both add third-party friction and a second vendor for the same job Turnstile already does on this platform.",
  ],
  requirements: [
    "Stop scripted submissions without an interactive puzzle for normal visitors.",
    "Verify the challenge on the server, never trust a client-reported result.",
    "Keep the endpoint usable when the challenge service is temporarily unreachable.",
    "Never mail from a submission already flagged as a bot.",
    "Keep a record of flagged submissions and why they were flagged, for review and tuning.",
    "Do not break the form in local development where no real challenge can be solved.",
  ],
  proposedArchitecture: {
    intro:
      "Signals are cheap-to-expensive. Local evidence (honeypot, timing) is checked first, and the captcha call is spent only when the submission still looks human.",
    points: [
      "Client: render the Turnstile widget explicitly when a site key exists, hold the token in state, and remount the widget after every submit so each attempt carries a fresh token.",
      "Transport: the token, the form's first-render timestamp and the honeypot field travel with the normal payload through the same validated schema.",
      "Server: `detectBot` runs first (honeypot, minimum fill time), then `verifyTurnstile` posts to siteverify with the secret and the caller's `cf-connecting-ip`.",
      "Storage: the submission is written with `isBot` and `botReason` either way; mail and the duplicate and rate-limit checks are skipped for flagged rows.",
      "Review: `isBot` is a list filter in the admin submissions table, so flagged rows are visible and reviewable rather than silently dropped.",
    ],
  },
  implementation: [
    {
      type: "code",
      title: "Client: one token per attempt",
      intro:
        "The widget is rendered explicitly so its lifecycle is owned by React instead of a global auto-render, and the token is cleared on expiry, on error and after every request.",
      language: "tsx",
      code: `// turnstile widget, mounted with a key that changes after each submit
widgetId = window.turnstile?.render(containerRef.current, {
  sitekey: siteKey,
  action: "contact", // siteverify must see the same action
  language: currentLocale(),
  callback: (token) => onToken(token),
  "expired-callback": () => onToken(undefined),
  "error-callback": () => onToken(undefined),
});

// submit button: no token, no submission (only when a site key is configured)
<ButtonSpinner
  type="submit"
  disabled={turnstile.enabled && !turnstile.token}
/>

// hook: tokens are single-use, so reset on settle, success or failure
onRequestEnd: turnstile.reset`,
    },
    {
      type: "code",
      title: "Server: verify, then trust the right token",
      intro:
        "siteverify is called with the secret and the caller's IP, with a timeout so a slow Cloudflare response cannot hold the request open.",
      language: "ts",
      code: `const body = new URLSearchParams({ secret, response: token });
if (ip) body.set("remoteip", ip);

const response = await fetch(
  "https://challenges.cloudflare.com/turnstile/v0/siteverify",
  { method: "POST", body, signal: AbortSignal.timeout(10_000) }
);

// success alone is not enough
export function isTrustedTurnstileResult(result, expectedAction, hostnames) {
  return (
    result.success === true &&
    result.action === expectedAction &&
    typeof result.hostname === "string" &&
    hostnames.has(result.hostname)
  );
}`,
      caption:
        "The expected hostname comes from the configured site URL; localhost is accepted only when the environment is development or test.",
    },
    {
      type: "list",
      title: "Order of checks",
      items: [
        "`detectBot` runs before any write: a filled honeypot or a fill time under 2 seconds flags the submission with a reason.",
        "The timing check only fires on plausible evidence. A missing timestamp, a negative elapsed time or a future value means the signal is unusable, not that the visitor is a bot.",
        "Turnstile runs only for submissions not already flagged: a known bot was never going to produce mail, so the siteverify call is wasted.",
        "A `false` verdict throws a captcha error; a network or non-2xx siteverify response throws a separate `TURNSTILE_UNAVAILABLE` error, so the visitor is told to retry rather than being told they failed.",
        "Duplicate detection (same message within 10 minutes) and the 5-per-hour cap apply to humans only, so a bot flood cannot burn a real sender's quota and trigger a lockout.",
        "Flagged submissions still store the IP and user agent from `cf-connecting-ip` and `user-agent` in metadata for later abuse review.",
      ],
    },
  ],
  decisions: [
    {
      type: "decision",
      title: "Key decisions",
      decisions: [
        {
          title: "Record bots instead of rejecting them",
          chosen:
            "Store the submission with `isBot: true` and a `botReason`, skip mail and skip the rate limit.",
          why: "A silent accept teaches the sender nothing about which signal fired, and a rejection would just move the tuning loop to the attacker while losing review data.",
          alternatives:
            "Return 4xx to every flagged submission; drop flagged rows entirely.",
          advantages: [
            "No feedback loop for spammers",
            "Evidence stays available for tuning",
            "Real visitors are never told they look like bots",
          ],
          disadvantages: [
            "Flagged rows accumulate in the table",
            "Needs a review filter or periodic cleanup",
          ],
          tradeoff:
            "Storage noise and admin attention in exchange for not training the attacker and keeping an audit trail.",
        },
        {
          title: "Bind the token to action and hostname",
          chosen:
            "Accept a token only when `success`, `action` and `hostname` all match expectations.",
          why: "A site key is public. Checking only `success` would accept a token solved for another action or another deployment of the same key.",
          alternatives: "Trust `success` from siteverify on its own.",
          tradeoff:
            "One extra configuration value to keep in sync when the site moves to a new domain.",
        },
        {
          title: "Layers instead of one gate",
          chosen:
            "Honeypot and fill time first, Turnstile for the rest, duplicate and rate limits for volume.",
          why: "Each signal is cheap to evaluate and covers the others' blind spots: a solved challenge still does not stop the same person from sending five identical messages.",
          tradeoff:
            "More moving parts to reason about, and the thresholds need occasional review against real traffic.",
        },
        {
          title: "Degrade, do not disappear, without a site key",
          chosen:
            "No site key means no widget and no disabled submit button; no secret means siteverify is skipped.",
          why: "Local development and preview deployments cannot solve a real challenge, and a form that is impossible to submit locally gets bypassed with ad-hoc edits.",
          tradeoff:
            "The fallback is only as strong as the honeypot and timing checks, so the keys stay required configuration in deployed environments.",
        },
      ],
    },
  ],
  verification: [
    'Submitting with the honeypot filled stores the row with `botReason: "honeypot_filled"` and queues no mail.',
    'Submitting inside the minimum fill window stores the row with `botReason: "submitted_too_fast"`.',
    "A missing, expired, reused or wrong-action token is rejected with a captcha error, and the widget is remounted so the retry carries a fresh token.",
    "Unit tests cover the trust rule (`success`, action, hostname combinations) and single-load script injection; the honeypot and timing verdicts are exercised through the contact flow rather than a dedicated unit test.",
    "Local runs confirm the form still works with the widget hidden, which is the development path and the fallback if the challenge service is unreachable.",
  ],
  outcome: [
    "Reaching the inbox requires a valid challenge solved for this action on this hostname, and real visitors usually see nothing at all.",
    "Flagged submissions are visible and reviewable instead of being silently dropped, so the thresholds can be tuned against real data.",
    "Mail is never triggered by a submission the server already believes is a bot, so the form cannot be used to flood a third party's inbox.",
  ],
  limitations: [
    "The rate limit and duplicate check are keyed on the submitter's email, not the IP, so a sender rotating addresses is limited only by the challenge.",
    "A human who solves the challenge and submits five messages an hour gets blocked; a scripted sender with fresh addresses gets flagged but still writes rows.",
    "Flagged rows stay in the table until someone deletes them, and nothing prunes them automatically.",
    "The 2-second fill heuristic can misfire on a very fast autofill; the consequence is a stored submission with no confirmation mail rather than spam reaching the inbox.",
    "Siteverify availability is part of the submission path: if Cloudflare is unreachable, real visitors must retry.",
  ],
  futureImprovements: [
    "Add an expiry or scheduled cleanup for flagged rows that were never reviewed.",
    "Add per-IP rate limiting alongside the per-email cap for senders who rotate addresses.",
    "Track the captcha failure rate so a regression in the widget or the key configuration shows up before visitors report it.",
  ],
  takeaways: [
    "A captcha is a signal, not the trust boundary: the decision and the evidence belong on the server.",
    "Evaluating cheap signals first keeps the expiry-prone token call off the path for obvious bots.",
    "Designing bot handling around silence beats designing it around rejection when the goal is to stop spam, not to prosecute it.",
  ],
  relatedCaseStudies: ["queued-email-delivery"],
};

type RobotsRule = {
  userAgent?: string | Array<string>;
  allow?: string | Array<string>;
  disallow?: string | Array<string>;
  crawlDelay?: number;
};

/** Private areas: authentication, dashboard and API endpoints. */
const PRIVATE_PATHS = [
  "/sign-in",
  "/sign-up",
  "/forgot-password",
  "/reset-password",
  "/auth-error",
  "/dashboard",
  "/api",
];

/** Private paths in every published locale, for robots.txt `Disallow`. */
export function privateDisallowPaths<TLocale extends string>(
  locales: ReadonlyArray<TLocale>,
  localize: (path: string, locale: TLocale) => string
): Array<string> {
  return PRIVATE_PATHS.flatMap((path) =>
    locales.map((locale) => localize(path, locale))
  );
}

type RobotsOptions = {
  rules: RobotsRule | Array<RobotsRule>;
  sitemap?: string | Array<string>;
  host?: string;
  comments?: Array<string>;
};

function toArray<T>(value: T | Array<T> | undefined): Array<T> {
  if (value === undefined) return [];
  return Array.isArray(value) ? value : [value];
}

export function makeRobotsTxt({
  rules,
  sitemap,
  host,
  comments,
}: RobotsOptions): string {
  const blocks: Array<string> = [];

  for (const rule of toArray(rules)) {
    const lines: Array<string> = [];

    const agents = toArray(rule.userAgent);
    if (agents.length === 0) {
      lines.push("User-agent: *");
    } else {
      for (const agent of agents) {
        lines.push(`User-agent: ${agent}`);
      }
    }

    for (const path of toArray(rule.allow)) {
      lines.push(`Allow: ${path}`);
    }
    for (const path of toArray(rule.disallow)) {
      lines.push(`Disallow: ${path}`);
    }
    if (rule.crawlDelay !== undefined) {
      lines.push(`Crawl-delay: ${rule.crawlDelay}`);
    }

    blocks.push(lines.join("\n"));
  }

  for (const url of toArray(sitemap)) {
    blocks.push(`Sitemap: ${url}`);
  }

  if (comments && comments.length > 0) {
    blocks.push(comments.map((comment) => `# ${comment}`).join("\n"));
  }

  if (host) {
    blocks.push(`Host: ${host}`);
  }

  return blocks.join("\n\n") + "\n";
}

type ImageInput =
  | string
  | {
      url: string;
      width?: number;
      height?: number;
      alt?: string;
      type?: string;
    };

export interface Metadata {
  title?: string | { default?: string; template?: string; absolute?: string };
  description?: string;
  applicationName?: string;
  keywords?: string | Array<string>;
  authors?: Array<{ name: string }>;
  creator?: string;
  metadataBase?: string | URL;
  alternates?: { canonical?: string; languages?: Record<string, string> };
  robots?: string | { index?: boolean; follow?: boolean };
  themeColor?: string;
  themeColorLight?: string;
  themeColorDark?: string;
  manifest?: string | false;
  openGraph?: {
    title?: string;
    description?: string;
    url?: string;
    siteName?: string;
    locale?: string;
    alternateLocale?: string | Array<string>;
    type?: string;
    images?: ImageInput | Array<ImageInput> | false;
  };
  twitter?: {
    card?: "summary" | "summary_large_image";
    title?: string;
    description?: string;
    site?: string;
    creator?: string;
    images?: ImageInput | Array<ImageInput> | false;
  };
}

export type Head = {
  meta: Array<Record<string, any>>;
  links: Array<Record<string, any>>;
};

type DiscoveredImage = {
  url: string;
  type?: string;
  width?: number;
  height?: number;
};

export interface Discovered {
  icons: Array<Record<string, string>>;
  manifest: string | null;
  openGraphImage: DiscoveredImage | null;
  twitterImage: DiscoveredImage | null;
}

export interface LocaleConfig {
  locales: ReadonlyArray<string>;
  current: () => string;
  ogLocale: (locale: string) => string;
  /** Canonical path (unlocalized, e.g. "/about") -> localized path for locale. */
  pathFor: (path: string, locale: string) => string;
  baseLocale: string;
}

export interface CreateMetadataOptions {
  /** Site-wide defaults. metadataBase is required. May be a function so locale-dependent values resolve per call. */
  defaults:
    | (Metadata & { metadataBase: string | URL })
    | (() => Metadata & { metadataBase: string | URL });
  /** `import * as discovered from 'virtual:metadata'` */
  discovered: Discovered;
  locale?: LocaleConfig;
}

const first = <T>(v: T | Array<T> | undefined | false): T | undefined =>
  !v ? undefined : Array.isArray(v) ? v[0] : v;
const norm = (i?: ImageInput) => (typeof i === "string" ? { url: i } : i);

export const mergeHead = (
  ...heads: Array<Partial<Head> | undefined>
): Head => ({
  meta: heads.flatMap((h) => h?.meta ?? []),
  links: heads.flatMap((h) => h?.links ?? []),
});

export function createMetadata({
  defaults,
  discovered,
  locale,
}: CreateMetadataOptions) {
  const { icons, manifest, openGraphImage, twitterImage } = discovered;
  const resolveDefaults = () =>
    typeof defaults === "function" ? defaults() : defaults;

  function resolveTitle(t: Metadata["title"], isGlobal: boolean, tpl?: string) {
    if (!t) return undefined;
    if (typeof t === "string") return isGlobal ? t : applyTemplate(tpl, t);
    if (t.absolute) return t.absolute;
    return t.default;
  }

  const applyTemplate = (tpl: string | undefined, text: string) =>
    tpl ? tpl.split("%s").join(text) : text;

  function build(m: Metadata, isGlobal: boolean, tpl?: string): Head {
    const base = String(m.metadataBase ?? resolveDefaults().metadataBase);
    const abs = (u: string) => {
      try {
        return new URL(u, base).href;
      } catch {
        return u;
      }
    };
    const meta: Array<Record<string, any>> = [];
    const links: Array<Record<string, any>> = [];
    const name = (k: string, v?: string) =>
      v && meta.push({ name: k, content: v });
    const prop = (k: string, v?: string | number) =>
      v != null && v !== "" && meta.push({ property: k, content: String(v) });

    const title = resolveTitle(m.title, isGlobal, tpl);
    if (title) meta.push({ title });
    name("description", m.description);
    name("application-name", m.applicationName);
    name(
      "keywords",
      Array.isArray(m.keywords) ? m.keywords.join(",") : m.keywords
    );
    name("author", m.authors?.map((a) => a.name).join(", "));
    name("creator", m.creator);
    if (m.themeColorLight)
      meta.push({
        name: "theme-color",
        media: "(prefers-color-scheme: light)",
        content: m.themeColorLight,
      });
    if (m.themeColorDark)
      meta.push({
        name: "theme-color",
        media: "(prefers-color-scheme: dark)",
        content: m.themeColorDark,
      });
    if (m.themeColor && !m.themeColorLight && !m.themeColorDark)
      name("theme-color", m.themeColor);
    if (m.robots)
      name(
        "robots",
        typeof m.robots === "string"
          ? m.robots
          : `${m.robots.index === false ? "noindex" : "index"}, ${m.robots.follow === false ? "nofollow" : "follow"}`
      );

    const current = locale?.current();
    const canonicalPath = m.alternates?.canonical;
    const localizedCanonical =
      canonicalPath && locale && current
        ? locale.pathFor(canonicalPath, current)
        : canonicalPath;
    if (localizedCanonical)
      links.push({ rel: "canonical", href: abs(localizedCanonical) });

    // Emit hreflang alternates when a canonical path is known (per-page) or for the global root.
    if (canonicalPath && locale) {
      for (const l of locale.locales) {
        links.push({
          rel: "alternate",
          hrefLang: l,
          href: abs(locale.pathFor(canonicalPath, l)),
        });
      }
      links.push({
        rel: "alternate",
        hrefLang: "x-default",
        href: abs(locale.pathFor(canonicalPath, locale.baseLocale)),
      });
    }
    if (m.alternates?.languages) {
      for (const [hrefLang, href] of Object.entries(m.alternates.languages)) {
        links.push({ rel: "alternate", hrefLang, href: abs(href) });
      }
    }

    const og = m.openGraph ?? {};
    const ogTitle = og.title ?? title;
    const ogDesc = og.description ?? m.description;
    const ogImg: any =
      og.images === false
        ? undefined
        : (norm(first(og.images)) ??
          (isGlobal ? (openGraphImage ?? undefined) : undefined));
    prop("og:title", ogTitle);
    prop("og:description", ogDesc);
    prop("og:type", og.type);
    prop("og:site_name", og.siteName);
    const localeAware = Boolean(
      locale && current && (isGlobal || canonicalPath)
    );
    const ogLocale =
      og.locale ?? (localeAware ? locale!.ogLocale(current!) : undefined);
    prop("og:locale", ogLocale);
    const alt =
      og.alternateLocale ??
      (localeAware
        ? locale!.locales
            .filter((l) => l !== current)
            .map((l) => locale!.ogLocale(l))
        : undefined);
    for (const a of Array.isArray(alt) ? alt : alt ? [alt] : [])
      prop("og:locale:alternate", a);
    const ogUrl = og.url ?? localizedCanonical;
    if (ogUrl) prop("og:url", abs(ogUrl));
    if (ogImg) {
      prop("og:image", abs(ogImg.url));
      prop("og:image:type", ogImg.type);
      prop("og:image:width", ogImg.width);
      prop("og:image:height", ogImg.height);
      prop("og:image:alt", ogImg.alt);
    }

    const tw = m.twitter ?? {};
    const twImg: any =
      tw.images === false
        ? undefined
        : (norm(first(tw.images)) ??
          (isGlobal ? (twitterImage ?? openGraphImage ?? ogImg) : ogImg) ??
          undefined);
    name(
      "twitter:card",
      tw.card ?? (twImg ? "summary_large_image" : undefined)
    );
    name("twitter:title", tw.title ?? ogTitle);
    name("twitter:description", tw.description ?? ogDesc);
    name("twitter:site", tw.site);
    name("twitter:creator", tw.creator);
    if (twImg) {
      name("twitter:image", abs(twImg.url));
      name("twitter:image:alt", twImg.alt);
    }
    return { meta, links };
  }

  const merge = (a: Metadata, b: Metadata): Metadata => ({
    ...a,
    ...b,
    alternates: { ...a.alternates, ...b.alternates },
    openGraph: { ...a.openGraph, ...b.openGraph },
    twitter: { ...a.twitter, ...b.twitter },
  });

  /** Root route. Applies defaults + files discovered in this app's public/. */
  function globalMetadata(config: Metadata = {}, extra?: Partial<Head>): Head {
    const d = resolveDefaults();
    const m = merge(d, config);
    const tpl = typeof d.title === "object" ? d.title.template : undefined;
    const head = build(m, true, tpl);
    head.meta.unshift(
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" }
    );
    head.links.push(...icons);
    const mf = m.manifest === false ? null : (m.manifest ?? manifest);
    if (mf) head.links.push({ rel: "manifest", href: mf });
    return mergeHead(head, extra);
  }

  /** Any route. Emits only what you pass; string titles get the template. */
  function pageMetadata(config: Metadata, extra?: Partial<Head>): Head {
    const d = resolveDefaults();
    const tpl = typeof d.title === "object" ? d.title.template : undefined;
    return mergeHead(build(config, false, tpl), extra);
  }

  /** Bind a different title template to a group of pages. */
  function createPageMetadata(opts: { titleTemplate: string }) {
    return (config: Metadata, extra?: Partial<Head>): Head =>
      mergeHead(build(config, false, opts.titleTemplate), extra);
  }

  return { globalMetadata, pageMetadata, createPageMetadata };
}

import { describe, expect, it } from "vitest";

import { withoutTrailingSlash } from "./i18n";
import { createMetadata } from "./metadata";

const discovered = {
  icons: [],
  manifest: null,
  openGraphImage: null,
  twitterImage: null,
};

const make = (currentLocale: string | (() => string)) =>
  createMetadata({
    discovered,
    defaults: { metadataBase: "https://example.com" },
    locale: {
      locales: ["en", "ar"],
      baseLocale: "en",
      currentLocale,
      pathFor: (p, l) => withoutTrailingSlash(l === "en" ? p : `/ar${p}`),
    },
  });

describe("createMetadata canonical", () => {
  it("localizes the canonical to the current locale", () => {
    const head = make("ar").pageMetadata({
      alternates: { canonical: "/about" },
    });

    expect(head.links).toContainEqual({
      rel: "canonical",
      href: "https://example.com/ar/about",
    });
  });

  it("re-resolves a locale getter on every build", () => {
    let locale = "en";
    const { pageMetadata } = make(() => locale);

    expect(
      pageMetadata({ alternates: { canonical: "/about" } }).links
    ).toContainEqual({
      rel: "canonical",
      href: "https://example.com/about",
    });

    locale = "ar";
    expect(
      pageMetadata({ alternates: { canonical: "/about" } }).links
    ).toContainEqual({
      rel: "canonical",
      href: "https://example.com/ar/about",
    });
  });

  it("keeps the root locale prefix without a trailing slash", () => {
    const head = make("ar").pageMetadata({ alternates: { canonical: "/" } });

    expect(head.links).toContainEqual({
      rel: "canonical",
      href: "https://example.com/ar",
    });
  });
});

describe("withoutTrailingSlash", () => {
  it("strips a trailing slash from a path but not from the root", () => {
    expect(withoutTrailingSlash("/works/")).toBe("/works");
    expect(withoutTrailingSlash("/ar/")).toBe("/ar");
    expect(withoutTrailingSlash("/")).toBe("/");
    expect(withoutTrailingSlash("/works")).toBe("/works");
  });

  it("strips a locale root path but never the root itself", () => {
    expect(withoutTrailingSlash("/ar/")).toBe("/ar");
    expect(withoutTrailingSlash("/ar/works/")).toBe("/ar/works");
    expect(withoutTrailingSlash("/")).toBe("/");
  });
});

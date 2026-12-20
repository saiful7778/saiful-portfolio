import { locales, localizeUrl } from "#paraglide/runtime.js";
import { describe, expect, it } from "vitest";

import { makeRobotsTxt, privateDisallowPaths } from "./robots";

const localize = (path: string, locale: (typeof locales)[number]) =>
  localizeUrl(path, { locale }).pathname;

describe("privateDisallowPaths", () => {
  it("disallows the private paths in every locale", () => {
    const paths = privateDisallowPaths(locales, localize);

    for (const locale of locales) {
      expect(paths).toContain(localize("/dashboard", locale));
    }
    expect(paths).toContain("/dashboard");
    expect(paths).toContain("/ar/dashboard");
  });
});

describe("makeRobotsTxt", () => {
  it("renders one Disallow line per path", () => {
    const disallow = privateDisallowPaths(locales, localize);
    const txt = makeRobotsTxt({ rules: [{ disallow }] });

    expect(txt).toContain("User-agent: *");
    expect(txt).toContain("Disallow: /dashboard");
    expect(txt).toContain("Disallow: /ar/dashboard");
  });
});

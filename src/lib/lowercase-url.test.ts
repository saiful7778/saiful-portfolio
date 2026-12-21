import { describe, expect, it } from "vitest";

import { lowercaseUrl } from "./lowercase-url";

describe("lowercaseUrl", () => {
  it("redirects a mixed-case route to its lowercase form", () => {
    expect(lowercaseUrl("https://example.com/About")).toBe(
      "https://example.com/about"
    );
    expect(lowercaseUrl("https://example.com/ar/STACK?x=1")).toBe(
      "https://example.com/ar/stack?x=1"
    );
  });

  it("leaves lowercase paths alone", () => {
    expect(lowercaseUrl("https://example.com/")).toBeNull();
    expect(lowercaseUrl("https://example.com/ar/stack")).toBeNull();
  });

  it("leaves hashed assets and files alone", () => {
    expect(
      lowercaseUrl("https://example.com/assets/index-KyyIPLzK.js")
    ).toBeNull();
    expect(lowercaseUrl("https://example.com/og-image.png")).toBeNull();
  });

  it("leaves TanStack server-function paths alone", () => {
    expect(
      lowercaseUrl(
        "https://example.com/_serverfn/eyJmaWxlIjoiL3NyYy9mZWF0dXJlcy9hdXRoL2F1dGguZnVuY3Rpb25zLnRzIn0"
      )
    ).toBeNull();
    expect(
      lowercaseUrl(
        "https://example.com/_serverFn/66e60b43dc0a7300dec90151395b519f13909ae0ae34c016e1a25bcc72a159a1"
      )
    ).toBeNull();
  });
});

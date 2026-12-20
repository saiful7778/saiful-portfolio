import { describe, expect, it } from "vitest";

import { restoreServerFnBase } from "./server-fn-path";

describe("restoreServerFnBase", () => {
  it("maps a stale lowercased server-fn path back to the case-sensitive base", async () => {
    const request = new Request("https://example.com/_serverfn/abc123?x=1", {
      method: "POST",
      body: "payload",
      headers: { "x-test": "kept" },
    });

    const result = await restoreServerFnBase(request);

    expect(result.url).toBe("https://example.com/_serverFn/abc123?x=1");
    expect(result.method).toBe("POST");
    expect(result.headers.get("x-test")).toBe("kept");
    expect(await result.text()).toBe("payload");
  });

  it("leaves other requests untouched", async () => {
    const request = new Request("https://example.com/case-studies/redis");
    expect(await restoreServerFnBase(request)).toBe(request);
  });
});

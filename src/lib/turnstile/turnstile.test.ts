import { afterEach, describe, expect, it, vi } from "vitest";

import { isTrustedTurnstileResult } from ".";

describe("isTrustedTurnstileResult", () => {
  const expectedAction = "contact";
  const expectedHostnames = new Set(["saifulislamrafi.com"]);

  it("accepts a solved challenge for our action on our host", () => {
    expect(
      isTrustedTurnstileResult(
        {
          success: true,
          action: expectedAction,
          hostname: "saifulislamrafi.com",
        },
        expectedAction,
        expectedHostnames
      )
    ).toBe(true);
  });

  it.each([
    {
      success: false,
      action: expectedAction,
      hostname: "saifulislamrafi.com",
    },
    { success: true, action: "signup", hostname: "saifulislamrafi.com" },
    { success: true, action: expectedAction, hostname: "evil.example" },
    { success: true, action: expectedAction },
  ])("rejects %o", (result) => {
    expect(
      isTrustedTurnstileResult(result, expectedAction, expectedHostnames)
    ).toBe(false);
  });
});

describe("loadTurnstileScript", () => {
  afterEach(() => {
    vi.resetModules();
    document.head.innerHTML = "";
    delete window.turnstile;
  });

  it("injects the script once and resolves when it loads", async () => {
    const { loadTurnstileScript } = await import(".");

    const first = loadTurnstileScript();
    const script = document.head.querySelector("script");

    expect(script?.src).toContain("challenges.cloudflare.com/turnstile");
    script?.dispatchEvent(new Event("load"));

    await expect(first).resolves.toBeUndefined();
    await loadTurnstileScript();

    expect(document.head.querySelectorAll("script")).toHaveLength(1);
  });

  it("rejects and retries after a failed load", async () => {
    const { loadTurnstileScript } = await import(".");

    const first = loadTurnstileScript();
    document.head.querySelector("script")?.dispatchEvent(new Event("error"));

    await expect(first).rejects.toThrow("Failed to load Cloudflare Turnstile");

    void loadTurnstileScript().catch(() => {});
    expect(document.head.querySelectorAll("script")).toHaveLength(2);
  });
});

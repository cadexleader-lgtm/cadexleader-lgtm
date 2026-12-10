import { describe, expect, it, vi } from "vitest";

describe("public base URL", () => {
  it("uses NEXT_PUBLIC_SITE_URL as the canonical address in production", async () => {
    vi.resetModules();
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://www.example-flammbois.com/");
    const { siteUrl } = await import("@/lib/site-url");
    expect(siteUrl()).toBe("https://www.example-flammbois.com");
    vi.unstubAllEnvs();
  });
});

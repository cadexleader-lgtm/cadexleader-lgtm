import { describe, expect, it } from "vitest";
import { homeSeoFor } from "@/lib/home-seo";

describe("home page SEO by market", () => {
  it("uses local, distinct titles and delivery language for all four sites", () => {
    const caFr = homeSeoFor("ca", "fr");
    const caEn = homeSeoFor("ca", "en");
    const us = homeSeoFor("us", "en");
    const fr = homeSeoFor("fr", "fr");

    expect(caFr.title).toContain("Québec");
    expect(caFr.description).toContain("code postal");
    expect(caEn.title).toContain("Quebec");
    expect(caEn.description).toContain("postal code");
    expect(us.title).toContain("Firewood");
    expect(us.description).toContain("ZIP code");
    expect(fr.title).toContain("Bois de chauffage");
    expect(fr.description).toContain("code postal");
    expect(new Set([caFr.title, caEn.title, us.title, fr.title]).size).toBe(4);
  });

  it("does not promise universal free delivery or payment at pre-order", () => {
    for (const seo of [homeSeoFor("ca", "fr"), homeSeoFor("ca", "en"), homeSeoFor("us", "en"), homeSeoFor("fr", "fr")]) {
      expect(seo.description.toLowerCase()).not.toMatch(/free delivery everywhere|livraison gratuite partout/);
      expect(seo.description.toLowerCase()).toMatch(/before payment|avant paiement/);
    }
  });
});

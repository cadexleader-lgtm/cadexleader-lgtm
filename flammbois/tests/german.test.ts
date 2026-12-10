import { describe, expect, it } from "vitest";
import { getDict } from "@/lib/i18n";
import { fr } from "@/lib/i18n/fr";
import { legalDoc } from "@/lib/content/legal";
import { faqFor } from "@/lib/content/faq";
import { evaluateDelivery } from "@/lib/data/zones";
import { regionFromPostalCode } from "@/lib/regions";
import { estimateHeatingNeeds } from "@/lib/calculator";
import { LEGAL_DOCS } from "@/lib/sites";

function keys(o: unknown, prefix = ""): string[] {
  if (!o || typeof o !== "object" || Array.isArray(o)) return [prefix];
  return Object.entries(o).flatMap(([k, v]) => keys(v, prefix ? `${prefix}.${k}` : k));
}

describe("German site", () => {
  it("has a complete German dictionary", () => {
    const de = getDict("de");
    expect(keys(de).sort()).toEqual(keys(fr).sort());
    expect(de.nav.shop).toBe("Shop");
    expect(de.common.taxesIncluded).toBe("inkl. MwSt.");
  });
  it("writes every legal page in German", () => {
    const company = { tradeName: "Flammbois", legalName: "Flammbois GmbH", address: "Musterstraße 1, 10115 Berlin", registration: "HRB 1", vatNumber: "DE123", publisher: "", host: "", mediator: "", email: "info@example.com", supplierName: "", supplierRegistration: "", supplierAddress: "", supplierWebsite: "" };
    for (const doc of LEGAL_DOCS) {
      const d = legalDoc(doc, "de", "de", { company, contactEmail: "info@example.com", whatsapp: null, freeFrom: null, missing: "—" });
      expect(d.title).toBeTruthy();
      expect(d.body).not.toMatch(/ la | le | les | vous /);
    }
    expect(legalDoc("notice", "de", "de", { company, contactEmail: null, whatsapp: null, freeFrom: null, missing: "—" }).body).toMatch(/§ 5 DDG/);
    expect(legalDoc("cancellation", "de", "de", { company, contactEmail: null, whatsapp: null, freeFrom: null, missing: "—" }).body).toMatch(/Muster-Widerrufsformular/);
  });
  it("answers the FAQ in German", () => {
    const groups = faqFor("de", "de", { freeFrom: "150 €", currency: "EUR" });
    expect(groups[0].title).toBe("Vorbestellung und Zahlung");
  });
  it("reads German postal codes and serves a German zone", () => {
    expect(regionFromPostalCode("de", "10115")).toBe("10");
    const zone = {
      id: "z", marketId: "de" as const, supplierId: null, name: "Berlin", regionCodes: ["10", "12", "13", "14"], excludedPostalPrefixes: [], includedPostalPrefixes: [],
      excludedProductIds: [], freeDelivery: true, freeDeliveryMinCents: 0, leadTimeDaysMin: 5, leadTimeDaysMax: 10, remoteAreaNote: {}, active: true,
    };
    expect(evaluateDelivery("de", "10115", [zone]).ok).toBe(true);
    expect(evaluateDelivery("de", "80331", [zone]).ok).toBe(false);
  });
  it("estimates heating needs for a German address in metric units", () => {
    const r = estimateHeatingNeeds({ market: "de", postalCode: "80331", area: 120, housing: "house", insulation: "average", appliance: "wood_stove", fuel: "hardwood", usage: "daily", months: 5 });
    expect(r.areaM2).toBe(120);
    expect(r.climate.label).toMatch(/PLZ/);
  });
});

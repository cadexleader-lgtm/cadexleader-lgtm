import { describe, expect, it } from "vitest";
import { evaluateDelivery, type DeliveryZone } from "@/lib/data/zones";

const zone: DeliveryZone = {
  id: "zone-ne",
  marketId: "us",
  supplierId: "firewood-supplier",
  name: "Northeast",
  regionCodes: ["NY"],
  excludedPostalPrefixes: [],
  includedPostalPrefixes: [],
  excludedProductIds: [],
  freeDelivery: true,
  freeDeliveryMinCents: 0,
  leadTimeDaysMin: 3,
  leadTimeDaysMax: 7,
  remoteAreaNote: { en: "", fr: "" },
  active: true,
};

describe("quoted stove freight", () => {
  it("allows an unassigned LTL stove only alongside a covered wood order", () => {
    const check = evaluateDelivery(
      "us",
      "10001",
      [zone],
      [
        { productId: "firewood", supplierId: "firewood-supplier" },
        { productId: "stove", supplierId: null, freightQuoteRequired: true },
      ],
      6000,
    );

    expect(check.ok).toBe(true);
    expect(check.freeDelivery).toBe(false);
    expect(check.zones.map((item) => item.id)).toEqual(["zone-ne"]);
  });

  it("blocks a stove by itself because LTL freight coverage is not yet confirmed", () => {
    const check = evaluateDelivery("us", "10001", [zone], [{ productId: "stove", supplierId: null, freightQuoteRequired: true }]);

    expect(check.ok).toBe(false);
    expect(check.blockedProductIds).toContain("stove");
  });
});

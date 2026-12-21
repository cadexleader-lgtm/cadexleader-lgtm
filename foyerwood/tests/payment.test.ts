import { describe, expect, it } from "vitest";
import { paymentMethods } from "@/lib/payment";

describe("payment methods by market", () => {
  const billing = {
    beneficiary: "",
    interacRecipient: "payments@example.com",
    paypalEmail: "paypal@example.com",
    bankDetails: "Bank account details",
    taxMention: "",
    validityDays: 14,
  };

  it("does not expose Interac in the US even if a recipient is configured", () => {
    const methods = paymentMethods(billing, 10000, "USD", "us");
    expect(methods.interac).toBeNull();
    expect(methods.paypal?.email).toBe("paypal@example.com");
    expect(methods.bank?.details).toBe("Bank account details");
  });

  it("keeps Interac available for Canada when configured", () => {
    expect(paymentMethods(billing, 10000, "CAD", "ca").interac).toBe("payments@example.com");
  });
});

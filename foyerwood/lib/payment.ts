// Payment methods shown to the customer once the order is confirmed
// (order page, pro forma, e-mails). Values come from Administration → Réglages.
import type { BillingSettings } from "./data/settings";
import type { MarketId } from "./markets";

export interface PaymentMethods {
  interac: string | null;
  paypal: { email: string | null; link: string | null } | null;
  bank: { beneficiary: string | null; details: string } | null;
}

/** PayPal.Me handle from "foyerwood", "@foyerwood" or a full paypal.me URL. */
export function paypalHandle(raw: string | null | undefined): string | null {
  const v = (raw ?? "").trim().replace(/^https?:\/\/(www\.)?paypal\.(me|com\/paypalme)\//i, "").replace(/^@/, "").split(/[/?#]/)[0];
  return /^[A-Za-z0-9._-]{2,40}$/.test(v) ? v : null;
}

/** PayPal.Me link with the exact amount pre-filled (e.g. https://paypal.me/foyerwood/663.10CAD). */
export function paypalLink(handle: string | null, amountCents: number, currency: string): string | null {
  if (!handle) return null;
  return `https://paypal.me/${encodeURIComponent(handle)}/${(amountCents / 100).toFixed(2)}${currency}`;
}

export function paymentMethods(b: BillingSettings | undefined, amountCents: number, currency: string, market: MarketId): PaymentMethods {
  const interac = market === "ca" ? b?.interacRecipient?.trim() || null : null;
  const ppEmail = b?.paypalEmail?.trim() || null;
  const ppLink = paypalLink(paypalHandle(b?.paypalMe), amountCents, currency);
  const details = b?.bankDetails?.trim() || "";
  return {
    interac,
    paypal: ppEmail || ppLink ? { email: ppEmail, link: ppLink } : null,
    bank: details || b?.beneficiary?.trim() ? { beneficiary: b?.beneficiary?.trim() || null, details } : null,
  };
}

export const hasAnyPayment = (m: PaymentMethods) => Boolean(m.interac || m.paypal || m.bank);

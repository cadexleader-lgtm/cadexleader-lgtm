// Static configuration of the three commercial markets.
// Commercial settings that the administrator can change (WhatsApp number,
// contact e-mail, tax notes…) live in the `markets` table, not here.

export type MarketId = "ca" | "us" | "fr" | "de";
export type Lang = "fr" | "en" | "de";
export type Currency = "CAD" | "USD" | "EUR";

export interface MarketConfig {
  id: MarketId;
  currency: Currency;
  languages: Lang[];
  defaultLang: Lang;
  timeZone: string;
  areaUnit: "m2" | "sqft";
  /** Two-letter code used in pre-order references (FB-CA-2026-000125). */
  refCode: string;
  flag: string;
  names: Record<Lang, string>;
  /** Label of the administrative regions used for delivery zones. */
  regionLabel: Record<Lang, string>;
  phonePrefix: string;
}

export const MARKETS: Record<MarketId, MarketConfig> = {
  ca: {
    id: "ca",
    currency: "CAD",
    languages: ["fr", "en"],
    defaultLang: "fr",
    timeZone: "America/Toronto",
    areaUnit: "sqft",
    refCode: "CA",
    flag: "🇨🇦",
    names: { fr: "Canada", en: "Canada", de: "Kanada" },
    regionLabel: { fr: "Province", en: "Province", de: "Provinz" },
    phonePrefix: "+1",
  },
  us: {
    id: "us",
    currency: "USD",
    languages: ["en"],
    defaultLang: "en",
    timeZone: "America/New_York",
    areaUnit: "sqft",
    refCode: "US",
    flag: "🇺🇸",
    names: { fr: "États-Unis", en: "United States", de: "Vereinigte Staaten" },
    regionLabel: { fr: "État", en: "State", de: "Bundesstaat" },
    phonePrefix: "+1",
  },
  fr: {
    id: "fr",
    currency: "EUR",
    languages: ["fr"],
    defaultLang: "fr",
    timeZone: "Europe/Paris",
    areaUnit: "m2",
    refCode: "FR",
    flag: "🇫🇷",
    names: { fr: "France", en: "France", de: "Frankreich" },
    regionLabel: { fr: "Département", en: "Département", de: "Département" },
    phonePrefix: "+33",
  },
  de: {
    id: "de",
    currency: "EUR",
    languages: ["de"],
    defaultLang: "de",
    timeZone: "Europe/Berlin",
    areaUnit: "m2",
    refCode: "DE",
    flag: "🇩🇪",
    names: { fr: "Allemagne", en: "Germany", de: "Deutschland" },
    regionLabel: { fr: "Zone postale", en: "Postal area", de: "PLZ-Gebiet" },
    phonePrefix: "+49",
  },
};

export const MARKET_IDS: MarketId[] = ["fr", "de", "ca", "us"];

export function isMarketId(v: unknown): v is MarketId {
  return v === "ca" || v === "us" || v === "fr" || v === "de";
}

export const SQFT_PER_M2 = 10.7639;

/** Metric markets (France, Germany): m², cm, kg. */
export function isMetric(m: MarketId): boolean {
  return MARKETS[m].areaUnit === "m2";
}

/** Pick the string for a language, falling back to French. */
export function pick<T>(lang: Lang, v: { fr: T; en: T; de?: T }): T {
  return lang === "de" ? (v.de ?? v.fr) : v[lang];
}

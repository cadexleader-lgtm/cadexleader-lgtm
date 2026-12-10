import { json, query, queryOne } from "../db/client";
import type { Currency, Lang, MarketId } from "../markets";
import type { LText } from "../format";
import type { CategoryKey } from "../sites";
import { camelize, camelizeAll } from "./util";
import type { MarketPromotions } from "../promotions";

export interface MarketSettings {
  id: MarketId;
  name: string;
  currency: Currency;
  defaultLanguage: Lang;
  languages: Lang[];
  timezone: string;
  active: boolean;
  whatsappNumber: string | null;
  contactEmail: string | null;
  contactPhone: string | null;
  businessHours: LText;
  pricesIncludeTax: boolean;
  taxNote: LText;
  freeDeliveryNote: LText;
}

export async function getMarketSettings(id: MarketId): Promise<MarketSettings> {
  const row = await queryOne(`select * from markets where id = $1`, [id]);
  if (!row) throw new Error(`Market ${id} is missing from the database`);
  return camelize<MarketSettings>(row);
}

export async function listMarketSettings(): Promise<MarketSettings[]> {
  return camelizeAll<MarketSettings>(await query(`select * from markets order by id`));
}

export async function updateMarketSettings(
  id: MarketId,
  s: Pick<MarketSettings, "whatsappNumber" | "contactEmail" | "contactPhone" | "businessHours" | "pricesIncludeTax" | "taxNote" | "freeDeliveryNote" | "active">,
) {
  await query(
    `update markets set whatsapp_number=$2, contact_email=$3, contact_phone=$4, business_hours=$5::text::jsonb,
       prices_include_tax=$6, tax_note=$7::text::jsonb, free_delivery_note=$8::text::jsonb, active=$9, updated_at=now()
     where id=$1`,
    [id, s.whatsappNumber, s.contactEmail, s.contactPhone, json(s.businessHours), s.pricesIncludeTax, json(s.taxNote), json(s.freeDeliveryNote), s.active],
  );
}

// ----------------------------------------------------------- key/value settings

export interface CompanySettings {
  tradeName: string;
  legalName: string;
  address: string;
  registration: string;
  vatNumber: string;
  publisher: string;
  host: string;
  mediator: string;
  email: string;
  /** Partner supplier who provides, prepares and delivers the wood (shown in the legal pages). */
  supplierName: string;
  supplierRegistration: string;
  supplierAddress: string;
  supplierWebsite: string;
  /** Google "leave a review" link (Google Business Profile), sent to customers after delivery. */
  googleReviewUrl?: string;
}

/** Pro forma invoice details, per market. */
export interface BillingSettings {
  /** Account holder shown for the bank transfer. */
  beneficiary: string;
  /** Bank details, one per line (IBAN / BIC, or institution / transit / account, or routing / account). */
  bankDetails: string;
  /** Tax mention printed on the pro forma (VAT exemption, GST/QST numbers…). */
  taxMention: string;
  /** Default validity of a pro forma, in days. */
  validityDays: number;
  /** Interac e-Transfer recipient (e-mail or phone registered for autodeposit), Canada. */
  interacRecipient?: string;
  /** PayPal account e-mail. */
  paypalEmail?: string;
  /** PayPal.Me name, used to pre-fill the amount (paypal.me/<name>/<amount>). */
  paypalMe?: string;
}

export interface SocialSettings {
  instagram: string;
  facebook: string;
  linkedin: string;
  youtube: string;
  tiktok: string;
}

const DEFAULTS = {
  company: {
    tradeName: "Flammbois",
    legalName: "",
    address: "",
    registration: "",
    vatNumber: "",
    publisher: "",
    host: "",
    mediator: "",
    email: "",
    supplierName: "",
    supplierRegistration: "",
    supplierAddress: "",
    supplierWebsite: "",
  } as CompanySettings,
  social: { instagram: "", facebook: "", linkedin: "", youtube: "", tiktok: "" } as SocialSettings,
  billing: {
    fr: { beneficiary: "", bankDetails: "", taxMention: "", validityDays: 14 },
    de: { beneficiary: "", bankDetails: "", taxMention: "", validityDays: 14 },
    ca: { beneficiary: "", bankDetails: "", taxMention: "", validityDays: 14 },
    us: { beneficiary: "", bankDetails: "", taxMention: "", validityDays: 14 },
  } as Record<MarketId, BillingSettings>,
  // Starting values, all editable in Administration → Promotions.
  promotions: {
    fr: {
      enabled: true,
      tiers: [{ minCents: 50000, percent: 5 }, { minCents: 100000, percent: 8 }],
      gifts: [{ minCents: 25000, productSlug: "allume-feu-laine-de-bois-100" }, { minCents: 60000, productSlug: "humidimetre-bois-de-chauffage" }],
    },
    de: {
      enabled: true,
      tiers: [{ minCents: 50000, percent: 5 }, { minCents: 100000, percent: 8 }],
      gifts: [{ minCents: 25000, productSlug: "naturanzuender-holzwolle-100" }, { minCents: 60000, productSlug: "holzfeuchtemessgeraet" }],
    },
    ca: {
      enabled: true,
      tiers: [{ minCents: 60000, percent: 5 }, { minCents: 120000, percent: 8 }],
      gifts: [{ minCents: 30000, productSlug: "allume-feu-laine-de-bois-50" }, { minCents: 70000, productSlug: "humidimetre-bois" }],
    },
    us: {
      enabled: true,
      tiers: [{ minCents: 60000, percent: 5 }, { minCents: 120000, percent: 8 }],
      gifts: [{ minCents: 30000, productSlug: "natural-fire-starters-48" }, { minCents: 70000, productSlug: "firewood-moisture-meter" }],
    },
  } as Record<MarketId, MarketPromotions>,
  /** Launch offer per market (see lib/data/launch.ts); empty = built-in defaults. */
  launch: {} as Record<string, unknown>,
  /** Advertising measurement (loaded only after the visitor's consent). */
  tracking: { metaPixelId: "" } as { metaPixelId: string },
};

type SettingKey = keyof typeof DEFAULTS;

export async function getSetting<K extends SettingKey>(key: K): Promise<(typeof DEFAULTS)[K]> {
  const row = await queryOne<{ value: unknown }>(`select value from site_settings where key = $1`, [key]);
  return { ...DEFAULTS[key], ...((row?.value as object) ?? {}) } as (typeof DEFAULTS)[K];
}

export async function setSetting<K extends SettingKey>(key: K, value: (typeof DEFAULTS)[K]) {
  await query(
    `insert into site_settings (key, value, updated_at) values ($1, $2::text::jsonb, now())
     on conflict (key) do update set value = excluded.value, updated_at = now()`,
    [key, json(value)],
  );
}

// ----------------------------------------------------------- categories

export interface Category {
  id: CategoryKey;
  position: number;
  name: LText;
  description: LText;
  imageUrl: string | null;
  active: boolean;
}

export async function listCategories(): Promise<Category[]> {
  return camelizeAll<Category>(await query(`select * from product_categories order by position`));
}

export async function updateCategory(id: CategoryKey, c: Pick<Category, "name" | "description" | "imageUrl" | "active">) {
  await query(
    `update product_categories set name=$2::text::jsonb, description=$3::text::jsonb, image_url=$4, active=$5 where id=$1`,
    [id, json(c.name), json(c.description), c.imageUrl, c.active],
  );
}

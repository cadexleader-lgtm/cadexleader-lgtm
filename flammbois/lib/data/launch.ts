import { query } from "../db/client";
import { MARKETS, type MarketId } from "../markets";
import { getSetting, setSetting } from "./settings";

/**
 * Launch offer: a fixed discount per cord for the first N orders, until an end date.
 * Applied on the server when the pre-order is sent, as a negative line on the order
 * ("Offre de lancement"), so it shows on the pro forma and in the admin.
 */
export interface LaunchOffer {
  enabled: boolean;
  /** Discount per cord (face cord unit), in cents. */
  centsPerCord: number;
  /** Number of orders that can benefit. */
  maxOrders: number;
  /** Last day of the offer (YYYY-MM-DD, market time zone). */
  endsOn: string;
}

export const LAUNCH_LINE_PREFIX = "Offre de lancement";

const DEFAULTS: Record<MarketId, LaunchOffer> = {
  ca: { enabled: true, centsPerCord: 1000, maxOrders: 20, endsOn: "2026-12-31" },
  us: { enabled: false, centsPerCord: 1000, maxOrders: 20, endsOn: "2026-12-31" },
  fr: { enabled: false, centsPerCord: 1000, maxOrders: 20, endsOn: "2026-12-31" },
  de: { enabled: false, centsPerCord: 1000, maxOrders: 20, endsOn: "2026-12-31" },
};

export async function getLaunchOffer(market: MarketId): Promise<LaunchOffer> {
  const all = (await getSetting("launch")) as Partial<Record<MarketId, Partial<LaunchOffer>>>;
  return { ...DEFAULTS[market], ...(all?.[market] ?? {}) };
}

export async function saveLaunchOffer(market: MarketId, offer: LaunchOffer) {
  const all = ((await getSetting("launch")) ?? {}) as Record<string, unknown>;
  await setSetting("launch", { ...all, [market]: offer });
}

/** Orders (not cancelled) that already received the launch offer. */
export async function launchOrdersUsed(market: MarketId): Promise<number> {
  const rows = await query<{ n: number }>(
    `select count(distinct oi.order_id)::int as n from order_items oi join orders o on o.id = oi.order_id
     where o.market_id = $1 and o.status <> 'cancelled' and oi.product_name like $2`,
    [market, `${LAUNCH_LINE_PREFIX}%`],
  );
  return rows[0]?.n ?? 0;
}

function todayIn(market: MarketId): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: MARKETS[market].timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

export interface LaunchStatus extends LaunchOffer {
  active: boolean;
  remaining: number;
}

export async function launchStatus(market: MarketId): Promise<LaunchStatus> {
  const offer = await getLaunchOffer(market);
  if (!offer.enabled || offer.centsPerCord <= 0) return { ...offer, active: false, remaining: 0 };
  const used = await launchOrdersUsed(market);
  const remaining = Math.max(0, offer.maxOrders - used);
  const active = remaining > 0 && todayIn(market) <= offer.endsOn;
  return { ...offer, active, remaining: active ? remaining : 0 };
}

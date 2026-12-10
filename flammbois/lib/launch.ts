// Countries open to visitors: France and Germany by default. To change, set
// ACTIVE_MARKETS (e.g. "fr,de") in Vercel (Settings → Environment Variables) and redeploy.
// Closed countries: their pages redirect to an open site and leave the sitemap,
// the country menu and hreflang tags. The administration keeps every country.
import type { Lang, MarketId } from "./markets";
import { SITES, SITE_IDS, type Site, type SiteId } from "./sites";

const ALL: MarketId[] = ["fr", "de", "ca", "us"];

function parse(v: string | undefined): MarketId[] {
  const list = (v ?? "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter((s): s is MarketId => (ALL as string[]).includes(s));
  return list.length ? Array.from(new Set(list)) : ["fr", "de"];
}

export const ACTIVE_MARKETS: MarketId[] = parse(process.env.ACTIVE_MARKETS);

export function isMarketActive(m: MarketId): boolean {
  return ACTIVE_MARKETS.includes(m);
}

export const ACTIVE_SITE_IDS: SiteId[] = SITE_IDS.filter((id) => isMarketActive(SITES[id].market));

export function isSiteActive(site: Site): boolean {
  return isMarketActive(site.market);
}

/** Where a visitor of a closed country is sent: the same language when possible. */
export function fallbackSite(lang: Lang): Site {
  const sites = ACTIVE_SITE_IDS.map((id) => SITES[id]);
  return sites.find((s) => s.lang === lang) ?? sites[0] ?? SITES.fr;
}

import { Gift, Sparkles, TrendingDown } from "lucide-react";
import type { Dict } from "@/lib/i18n/fr";
import type { ResolvedPromotions } from "@/lib/promotions";
import type { LaunchStatus } from "@/lib/data/launch";
import { fmt, formatMoney } from "@/lib/format";

/** Current offers, shown above product grids: launch offer, volume discounts, free accessories. */
export function OffersStrip({
  promos,
  launch,
  t,
  currency,
  locale,
  className = "",
}: {
  promos: ResolvedPromotions | null;
  launch: LaunchStatus | null;
  t: Dict;
  currency: string;
  locale: string;
  className?: string;
}) {
  const money = (c: number) => formatMoney(c, currency, locale);
  const items: Array<{ key: string; icon: "launch" | "tier" | "gift"; text: string; strong?: boolean }> = [];
  if (launch?.active) {
    const end = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long" }).format(new Date(`${launch.endsOn}T12:00:00`));
    items.push({
      key: "launch",
      icon: "launch",
      strong: true,
      text: fmt(t.offers.launch, { amount: money(launch.centsPerCord), n: launch.maxOrders, date: end, left: launch.remaining }),
    });
  }
  if (promos?.enabled) {
    if (promos.tiers.length) {
      items.push({
        key: "tiers",
        icon: "tier",
        text: fmt(t.offers.tiers, { list: promos.tiers.map((tier) => fmt(t.offers.tier, { pct: tier.percent, amount: money(tier.minCents) })).join(" · ") }),
      });
    }
    for (const g of promos.gifts) items.push({ key: `g${g.productId}`, icon: "gift", text: fmt(t.promo.giftLine, { amount: money(g.minCents), gift: g.name }) });
  }
  if (!items.length) return null;
  const Icon = { launch: Sparkles, tier: TrendingDown, gift: Gift };
  return (
    <ul className={`grid gap-2 sm:grid-cols-2 lg:flex lg:flex-wrap ${className}`} aria-label={t.offers.title}>
      {items.map((it) => {
        const I = Icon[it.icon];
        return (
          <li
            key={it.key}
            className={`flex items-start gap-2.5 rounded-[var(--radius-card)] px-4 py-3 text-[0.88rem] leading-snug ${
              it.strong ? "bg-forest-950 text-cream sm:col-span-2 lg:basis-full" : "bg-wood-100/70 text-charcoal"
            }`}
          >
            <I className={`mt-0.5 h-4 w-4 shrink-0 ${it.strong ? "text-wood" : "text-wood-600"}`} />
            <span>{it.text}</span>
          </li>
        );
      })}
    </ul>
  );
}

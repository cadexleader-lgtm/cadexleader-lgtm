import Link from "next/link";
import { ProductVisual } from "./ProductVisual";
import { AddButton } from "@/components/cart/AddToCart";
import type { PublicProduct } from "@/lib/data/products";
import { canOrder } from "@/lib/data/products";
import type { Site } from "@/lib/sites";
import { productPath } from "@/lib/sites";
import type { Dict } from "@/lib/i18n";
import { fmt, money } from "@/lib/format";
import type { Currency } from "@/lib/markets";
import { savingPercent } from "@/lib/promotions";

const DOT = { available: "bg-success", limited: "bg-warning", out_of_stock: "bg-danger", unavailable: "bg-stone" } as const;

export function ProductCard({
  p,
  site,
  t,
  currency,
  formatLabel,
  priority,
  taxLabel,
}: {
  p: PublicProduct;
  site: Site;
  t: Dict;
  currency: Currency;
  formatLabel: string;
  priority?: boolean;
  /** "taxes incluses" / "avant taxes", shown under the price. */
  taxLabel?: string;
}) {
  const href = productPath(site, p.slug);
  const orderable = canOrder(p.availability);
  const saving = savingPercent(p.priceCents, p.compareAtCents);
  return (
    <article className="group flex h-full flex-col rounded-[1.75rem] bg-white p-2 shadow-[var(--shadow-soft)] ring-1 ring-line/70 transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
      <Link href={href} className="relative block overflow-hidden rounded-[1.35rem] bg-cream-200" tabIndex={-1} aria-hidden>
        <ProductVisual
          image={p.image}
          alt={p.name}
          pendingLabel={t.common.photoPending}
          priority={priority}
          className="aspect-[4/3.4] transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
          sizes="(min-width: 1024px) 25vw, 50vw"
        />
        <span className="absolute left-2 top-2 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[0.66rem] font-bold text-charcoal shadow-sm backdrop-blur sm:left-3 sm:top-3 sm:text-[0.72rem]">
          <span className={`h-2 w-2 rounded-full ${DOT[p.availability]}`} />
          {t.availability[p.availability]}
        </span>
        {saving > 0 && (
          <span className="absolute right-2 top-2 rounded-full bg-wood px-2.5 py-1 text-[0.72rem] font-bold text-ink shadow-[0_6px_14px_-6px_rgb(0_0_0/0.5)] sm:right-3 sm:top-3 sm:text-[0.8rem]">
            −{saving} %
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-3 sm:px-3 sm:pt-4">
        <p className="line-clamp-1 text-[0.7rem] font-bold text-pine sm:text-[0.76rem]">{formatLabel}</p>
        <h3 className="mt-1 text-[0.98rem] leading-snug text-forest sm:text-[1.12rem]">
          <Link href={href} className="rounded-md hover:text-wood-600">
            {p.name}
          </Link>
        </h3>
        <p className="mt-1 hidden text-[0.84rem] text-stone sm:line-clamp-1">{p.shortDescription}</p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <p className="min-w-0 leading-none">
            <span className={`font-display text-[1.2rem] font-semibold tracking-tight tabular-nums sm:text-[1.45rem] ${saving > 0 ? "text-wood-600" : "text-forest"}`}>{money(site, p.priceCents, currency)}</span>
            {p.compareAtCents && p.compareAtCents > p.priceCents && (
              <span className="ml-1.5 text-[0.8rem] text-stone line-through sm:text-sm">{money(site, p.compareAtCents, currency)}</span>
            )}
            <span className="mt-1.5 block text-[0.72rem] text-stone">{fmt(t.common.perUnit, { unit: p.unitLabel }).replace(/^\/\s*/, "/ ")}{taxLabel ? ` · ${taxLabel}` : ""}</span>
            <span className="mt-1 block text-[0.7rem] text-stone/80">{fmt(t.common.minQty, { n: p.minQty, unit: p.minQty > 1 ? p.unitLabelPlural : p.unitLabel })}</span>
          </p>
          <AddButton round productId={p.id} minQty={p.minQty} label={t.common.addToPreorder} shortLabel={t.common.addShort} addedLabel={t.common.added} disabled={!orderable} />
        </div>
      </div>
    </article>
  );
}

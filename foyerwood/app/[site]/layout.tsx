import type { Metadata } from "next";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { listPublishedArticles } from "@/lib/data/blog";
import { CartProvider } from "@/components/cart/CartProvider";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { FloatingCart } from "@/components/cart/FloatingCart";
import { ExitIntent } from "@/components/cart/ExitIntent";
import { listProducts, toPublicProduct } from "@/lib/data/products";
import { reviewStats } from "@/lib/data/reviews";
import { resolvePromotions } from "@/lib/data/promotions";
import { launchStatus } from "@/lib/data/launch";
import { MetaPixel } from "@/components/tracking/MetaPixel";
import { getSetting } from "@/lib/data/settings";
import { loadSite, type SiteParams } from "@/lib/site-context";
import { SITES, blogPath, categoryPath, legalPath, productPath, routePath, siblingSites } from "@/lib/sites";
import { MARKETS } from "@/lib/markets";
import { ACTIVE_SITE_IDS } from "@/lib/launch";
import { getDict } from "@/lib/i18n";
import { loc, money } from "@/lib/format";
import { whatsappLink } from "@/lib/whatsapp";
import { seasonMessage } from "@/lib/season";
import { formatMoney } from "@/lib/format";
import { siteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: SiteParams): Promise<Metadata> {
  const { site: siteId } = await params;
  const ctx = await loadSite(siteId);
  return {
    title: { default: ctx.t.meta.title, template: "%s · Foyerwood" },
    description: ctx.t.meta.description,
    openGraph: {
      siteName: "Foyerwood",
      locale: ctx.site.locale.replace("-", "_"),
      type: "website",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Foyerwood" }],
    },
    twitter: { card: "summary_large_image", images: ["/og-image.jpg"] },
  };
}

export default async function SiteLayout({ children, params }: SiteParams & { children: React.ReactNode }) {
  const { site: siteId } = await params;
  const ctx = await loadSite(siteId);
  const { site, t, categories } = ctx;
  const market = MARKETS[site.market];
  const siblings = siblingSites(site).map((s) => s.id);

  const sites = ACTIVE_SITE_IDS.map((id) => {
    const s = SITES[id];
    const m = MARKETS[s.market];
    const d = getDict(s.lang);
    return {
      id,
      flag: m.flag,
      label: `${m.names[s.lang]}${m.languages.length > 1 ? ` — ${s.lang === "fr" ? "Français" : "English"}` : ""}`,
      sublabel: `${m.currency} · ${d.nav.shop}`,
      href: s.prefix,
      current: id === site.id,
      sameMarket: siblings.includes(id),
    };
  });

  const base = siteUrl();
  const phone = ctx.settings.contactPhone?.trim() || null;
  const email = ctx.settings.contactEmail?.trim() || ctx.company.email || null;
  const sameAs = Object.values(ctx.social ?? {}).filter((v): v is string => typeof v === "string" && /^https?:\/\//.test(v));
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${base}/#organization`,
        name: ctx.company.tradeName || "Foyerwood",
        ...(ctx.company.legalName ? { legalName: ctx.company.legalName } : {}),
        url: `${base}${site.prefix}`,
        logo: `${base}/brand/foyerwood-logo.png`,
        image: `${base}/og-image.jpg`,
        ...(email ? { email } : {}),
        ...(phone ? { telephone: phone } : {}),
        areaServed: { "@type": "Country", name: market.names[site.lang] },
        ...(phone || email
          ? {
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  contactType: "customer service",
                  ...(phone ? { telephone: phone } : {}),
                  ...(email ? { email } : {}),
                  areaServed: site.market.toUpperCase(),
                  availableLanguage: market.languages.map((l) => (l === "fr" ? "French" : "English")),
                },
              ],
            }
          : {}),
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${base}${site.prefix}#website`,
        url: `${base}${site.prefix}`,
        name: "Foyerwood",
        inLanguage: site.locale,
        publisher: { "@id": `${base}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: { "@type": "EntryPoint", urlTemplate: `${base}${routePath(site, "shop")}?q={search_term_string}` },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  const stats = await reviewStats(site.market);
  const rating =
    stats.count > 0 && stats.average != null
      ? {
          average: stats.average,
          href: routePath(site, "reviews"),
          text: (stats.count === 1 ? t.marketing.reviewsOne : t.marketing.reviews)
            .replace("{avg}", new Intl.NumberFormat(site.locale, { maximumFractionDigits: 1 }).format(stats.average))
            .replace("{n}", String(stats.count)),
        }
      : null;
  // Compact catalogue for the slide-in cart (name, photo, price, quantities).
  const drawerProducts = (await listProducts(site.market, site.lang)).map((prod) => {
    const pub = toPublicProduct(prod, site.lang);
    return {
      id: pub.id,
      name: pub.name,
      href: productPath(site, pub.slug),
      image: pub.image,
      priceCents: pub.priceCents,
      unitLabel: pub.unitLabel,
      unitLabelPlural: pub.unitLabelPlural,
      minQty: pub.minQty,
      maxQty: pub.maxQty,
      categoryId: pub.categoryId,
      compareAtCents: pub.compareAtCents,
    };
  });
  const promotions = await resolvePromotions(site.market, site.lang);
  // Announcement bar: the first volume discount and the first gift, if any.
  const fm = (c: number) => money(site, c, market.currency);
  const firstTier = promotions.enabled ? promotions.tiers[0] : undefined;
  const firstGift = promotions.enabled ? promotions.gifts[0] : undefined;
  const [launch, tracking] = await Promise.all([launchStatus(site.market), getSetting("tracking")]);
  const promoBar = [
    ...(launch.active ? [t.offers.bar.replace("{amount}", fm(launch.centsPerCord)).replace("{left}", String(launch.remaining))] : []),
    ...(firstGift ? [t.promo.barGift.replace("{amount}", fm(firstGift.minCents)).replace("{gift}", firstGift.name)] : []),
    ...(firstTier ? [t.promo.bar.replace("{amount}", fm(firstTier.minCents)).replace("{pct}", String(firstTier.percent))] : []),
  ];

  return (
    <CartProvider market={site.market}>
      {/* Organization + WebSite structured data, read by Google and Bing. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }} />
      <Header
        homeHref={site.prefix}
        shopHref={routePath(site, "shop")}
        calculatorHref={routePath(site, "calculator")}
        aboutHref={routePath(site, "about")}
        preorderHref={routePath(site, "preorder")}
        blogHref={blogPath(site)}
        contactHref={routePath(site, "contact")}
        faqHref={routePath(site, "faq")}
        deliveryHref={routePath(site, "delivery")}
        trackHref={routePath(site, "track")}
        categories={categories
          .filter((c) => c.active)
          .map((c) => ({ key: c.id, name: loc(c.name, site.lang), description: loc(c.description, site.lang), href: categoryPath(site, c.id) }))}
        sites={sites}
        promos={[
          seasonMessage(t.marketing.season),
          ...promoBar,
          t.marketing.zeroPay.replace("{zero}", formatMoney(0, market.currency, site.locale)),
          ctx.freeThresholdCents
            ? t.topbar.freeDeliveryFrom.replace("{amount}", money(site, ctx.freeThresholdCents, market.currency))
            : t.topbar.freeDelivery,
        ]}
        current={{ flag: market.flag, currency: market.currency, short: market.languages.length > 1 ? site.lang.toUpperCase() : market.id.toUpperCase() }}
        contact={{
          phone: ctx.settings.contactPhone,
          email: ctx.settings.contactEmail,
          whatsappHref: whatsappLink(ctx.settings.whatsappNumber),
          freeLabel: ctx.freeThresholdCents
            ? t.topbar.freeDeliveryFrom.replace("{amount}", money(site, ctx.freeThresholdCents, market.currency))
            : t.topbar.freeDelivery,
        }}
        labels={{
          home: t.nav.home,
          shop: t.nav.shop,
          categories: t.nav.categories,
          calculator: t.nav.calculator,
          about: t.nav.about,
          blog: t.nav.blog,
          contact: t.nav.contact,
          faq: t.nav.faq,
          delivery: t.nav.delivery,
          track: t.nav.track,
          search: t.nav.search,
          searchPlaceholder: t.nav.searchPlaceholder,
          cart: t.nav.cart,
          cartCount: t.nav.cartCount,
          openMenu: t.nav.openMenu,
          closeMenu: t.nav.closeMenu,
          allProducts: t.nav.allProducts,
          country: t.nav.country,
          skip: t.nav.skip,
          countryNotice: t.nav.countryNotice.replace("{country}", market.names[site.lang]),
          whatsapp: t.topbar.whatsapp,
        }}
      />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer ctx={ctx} articles={await listPublishedArticles(site.lang, site.market, 3)} />
      <div aria-hidden="true" className="h-[calc(4rem+env(safe-area-inset-bottom))] lg:hidden" />
      <FloatingCart
        products={drawerProducts.map(({ id, name, image }) => ({ id, name, image }))}
        hideOn={[routePath(site, "preorder")]}
        labels={{ open: t.nav.cartCount, added: t.cartDrawer.added }}
      />
      <CartDrawer
        products={drawerProducts}
        currency={market.currency}
        locale={site.locale}
        preorderHref={routePath(site, "preorder")}
        shopHref={routePath(site, "shop")}
        freeThresholdCents={ctx.freeThresholdCents}
        rating={rating}
        promotions={promotions}
        promoLabels={t.promo}
        labels={{
          ...t.cartDrawer,
          perUnit: t.common.perUnit,
          minQty: t.common.minQty,
          decrease: t.common.decrease,
          increase: t.common.increase,
          quantity: t.common.quantity,
          photoPending: t.common.photoPending,
          notReserved: t.marketing.notReserved,
          zeroToday: t.marketing.zeroToday.replace("{zero}", formatMoney(0, market.currency, site.locale)),
        }}
      />
      <ExitIntent
        hideOn={[routePath(site, "preorder")]}
        preorderHref={routePath(site, "preorder")}
        labels={t.marketing.exit}
      />
      <MetaPixel
        pixelId={tracking.metaPixelId || null}
        privacyHref={legalPath(site, "privacy")}
        labels={{ text: t.cookies.text, accept: t.cookies.accept, refuse: t.cookies.refuse, more: t.cookies.more }}
      />
    </CartProvider>
  );
}

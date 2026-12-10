"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Calculator, Check, ChevronDown, Globe, Home, LayoutGrid, Menu, PackageSearch, Phone, Search, ShoppingBasket, Sparkles, X } from "lucide-react";
import { Logo } from "@/components/art/Logo";
import { useCart } from "@/components/cart/CartProvider";

export interface HeaderProps {
  homeHref: string;
  shopHref: string;
  calculatorHref: string;
  aboutHref: string;
  preorderHref: string;
  blogHref: string;
  contactHref: string;
  faqHref: string;
  deliveryHref: string;
  trackHref: string;
  categories: Array<{ key: string; name: string; description: string; href: string }>;
  sites: Array<{ id: string; label: string; sublabel: string; flag: string; href: string; current: boolean; sameMarket: boolean }>;
  current: { flag: string; currency: string; short: string };
  contact: { phone: string | null; email: string | null; whatsappHref: string | null; freeLabel: string };
  /** Rotating announcements (real season countdown, zero-risk, free delivery). */
  promos?: string[];
  labels: {
    home: string;
    shop: string;
    categories: string;
    calculator: string;
    about: string;
    blog: string;
    contact: string;
    faq: string;
    delivery: string;
    track: string;
    search: string;
    searchPlaceholder: string;
    cart: string;
    cartCount: string;
    openMenu: string;
    closeMenu: string;
    menu: string;
    allProducts: string;
    country: string;
    skip: string;
    countryNotice: string;
    whatsapp: string;
  };
}

const COOKIE = "flammbois_site";

function rememberSite(id: string) {
  document.cookie = `${COOKIE}=${id}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
}

type Panel = null | "shop" | "site" | "search";

/**
 * Flammbois header: a slim announcement line, then a floating pill that stays
 * pinned while scrolling. Categories live in a "Shop" panel; on phones a
 * bottom tab bar keeps Home, Shop, Calculator and Pre-order under the thumb,
 * and the menu opens as a bottom sheet.
 */
export function Header(p: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { count, ready, openDrawer } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [scrolled, setScrolled] = useState(false);
  const [bump, setBump] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const prevCount = useRef(count);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (ready && count > prevCount.current) {
      setBump(true);
      const t = setTimeout(() => setBump(false), 600);
      prevCount.current = count;
      return () => clearTimeout(t);
    }
    prevCount.current = count;
  }, [count, ready]);

  useEffect(() => {
    setMenuOpen(false);
    setPanel(null);
  }, [pathname]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) setPanel(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPanel(null);
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (panel === "search") searchRef.current?.focus();
  }, [panel]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) => (href === p.homeHref ? pathname === href : pathname?.startsWith(href));
  const inShop = !!isActive(p.shopHref) || p.categories.some((c) => isActive(c.href));
  const toggle = (name: Exclude<Panel, null>) => setPanel((cur) => (cur === name ? null : name));

  const chooseSite = (s: HeaderProps["sites"][number]) => {
    rememberSite(s.id);
    setPanel(null);
    setMenuOpen(false);
    router.push(s.href);
  };

  const onSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = new FormData(e.currentTarget).get("q")?.toString().trim();
    setMenuOpen(false);
    setPanel(null);
    router.push(q ? `${p.shopHref}?q=${encodeURIComponent(q)}` : p.shopHref);
  };

  const navLink = (href: string, label: string) => (
    <Link
      href={href}
      aria-current={isActive(href) ? "page" : undefined}
      className={`whitespace-nowrap rounded-full px-3.5 py-2 text-[0.9rem] font-bold transition-colors xl:px-4 ${isActive(href) ? "bg-forest text-cream" : "text-charcoal hover:bg-sage-100 hover:text-forest"}`}
    >
      {label}
    </Link>
  );

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[90] focus:rounded-full focus:bg-forest focus:px-4 focus:py-2 focus:text-cream">
        {p.labels.skip}
      </a>

      {/* Announcement line */}
      <div className="bg-sage-100 text-[0.82rem] text-forest">
        <div className="container-page flex h-9 items-center justify-center gap-4 sm:justify-between">
          <PromoTicker messages={p.promos?.length ? p.promos : [p.contact.freeLabel]} />
          <div className="hidden shrink-0 items-center gap-4 sm:flex">
            <Link href={p.trackHref} className="flex items-center gap-1.5 font-bold hover:text-wood-600">
              <PackageSearch className="h-3.5 w-3.5" /> {p.labels.track}
            </Link>
            {p.contact.phone && (
              <a href={`tel:${p.contact.phone.replace(/\s/g, "")}`} className="hidden items-center gap-1.5 font-bold hover:text-wood-600 lg:flex">
                <Phone className="h-3.5 w-3.5" /> {p.contact.phone}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Floating pill */}
      <header className="sticky top-0 z-40 pt-2 sm:pt-3">
        <div className="container-page" ref={barRef}>
          <div
            className={`relative flex h-16 items-center gap-3 rounded-full bg-white/90 pl-4 pr-2 ring-1 backdrop-blur-xl transition-shadow duration-300 sm:pl-6 ${
              scrolled ? "shadow-[var(--shadow-lift)] ring-line" : "shadow-[var(--shadow-soft)] ring-line/60"
            }`}
          >
            <Link href={p.homeHref} className="shrink-0 rounded-full" aria-label="Flammbois">
              <Logo />
            </Link>

            <nav className="mx-auto hidden items-center gap-0.5 lg:flex" aria-label="Main">
              <button
                type="button"
                onClick={() => toggle("shop")}
                aria-expanded={panel === "shop"}
                aria-controls="shop-panel"
                className={`flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[0.9rem] font-bold transition-colors xl:px-4 ${
                  inShop || panel === "shop" ? "bg-forest text-cream" : "text-charcoal hover:bg-sage-100 hover:text-forest"
                }`}
              >
                <LayoutGrid className="h-4 w-4" /> {p.labels.shop}
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${panel === "shop" ? "rotate-180" : ""}`} />
              </button>
              {navLink(p.calculatorHref, p.labels.calculator)}
              {navLink(p.deliveryHref, p.labels.delivery)}
              {navLink(p.blogHref, p.labels.blog)}
              {navLink(p.aboutHref, p.labels.about)}
            </nav>

            <div className="ml-auto flex items-center gap-1 lg:ml-0">
              <button
                type="button"
                onClick={() => toggle("search")}
                aria-expanded={panel === "search"}
                aria-label={p.labels.search}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-forest transition hover:bg-sage-100"
              >
                <Search className="h-[18px] w-[18px]" />
              </button>
              <button
                type="button"
                onClick={() => toggle("site")}
                aria-expanded={panel === "site"}
                aria-label={p.labels.country}
                className="hidden h-11 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[0.85rem] font-bold text-forest transition hover:bg-sage-100 sm:flex"
              >
                <span className="text-base leading-none">{p.current.flag}</span>
                {p.current.short}
                <ChevronDown className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={openDrawer}
                aria-haspopup="dialog"
                aria-label={p.labels.cartCount.replace("{n}", String(count))}
                className={`hidden h-12 cursor-pointer items-center gap-2.5 rounded-full bg-forest pl-5 pr-2 font-display text-[0.9rem] font-medium text-cream transition hover:bg-pine lg:flex ${bump ? "scale-105" : ""}`}
              >
                <ShoppingBasket className="h-4 w-4" />
                <span className="hidden xl:inline">{p.labels.cart}</span>
                <span className={`flex h-8 min-w-8 items-center justify-center rounded-full bg-wood px-2 text-[0.78rem] font-bold tabular-nums text-ink ${bump ? "animate-badge-pop" : ""}`}>
                  {ready ? count : 0}
                </span>
              </button>
              <button
                type="button"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-sage-100 text-forest lg:hidden"
                onClick={() => setMenuOpen(true)}
                aria-label={p.labels.openMenu}
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>

            {panel === "shop" && (
              <div id="shop-panel" className="absolute inset-x-0 top-full z-50 mt-3 animate-fade-in rounded-[2rem] bg-white p-3 shadow-[var(--shadow-lift)] ring-1 ring-line">
                <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
                  {p.categories.map((c) => (
                    <Link key={c.key} href={c.href} className="group rounded-3xl p-4 transition hover:bg-sage-100">
                      <span className="flex items-center justify-between font-display text-[1.05rem] font-semibold text-forest">
                        {c.name}
                        <ArrowRight className="h-4 w-4 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                      </span>
                      <span className="mt-1 line-clamp-2 block text-[0.85rem] leading-snug text-stone">{c.description}</span>
                    </Link>
                  ))}
                </div>
                <Link href={p.shopHref} className="mt-2 flex items-center justify-center gap-2 rounded-full bg-wood-100 px-4 py-3 font-display font-semibold text-wood-600 transition hover:bg-wood hover:text-ink">
                  {p.labels.allProducts} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}

            {panel === "search" && (
              <form
                onSubmit={onSearch}
                role="search"
                className="absolute inset-x-0 top-full z-50 mt-3 flex h-16 animate-fade-in items-center gap-2 rounded-full bg-white pl-6 pr-2 shadow-[var(--shadow-lift)] ring-1 ring-line"
              >
                <Search className="h-5 w-5 shrink-0 text-stone" />
                <input
                  ref={searchRef}
                  name="q"
                  type="search"
                  placeholder={p.labels.searchPlaceholder}
                  aria-label={p.labels.search}
                  className="h-full min-w-0 flex-1 bg-transparent text-base text-charcoal placeholder:text-stone/70 focus:outline-none"
                />
                <button type="submit" aria-label={p.labels.search} className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-wood text-ink hover:bg-ember sm:w-auto sm:gap-2 sm:px-5 sm:font-display sm:font-medium">
                  <span className="hidden sm:inline">{p.labels.search}</span> <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}

            {panel === "site" && <SiteMenu sites={p.sites} onChoose={chooseSite} title={p.labels.country} notice={p.labels.countryNotice} />}
          </div>
        </div>
      </header>

      {/* Phone / tablet tab bar */}
      <nav aria-label={p.labels.menu} className="tab-bar fixed inset-x-3 bottom-3 z-50 pb-[env(safe-area-inset-bottom)] lg:hidden">
        <div className="mx-auto grid max-w-md grid-cols-4 rounded-full bg-forest-950/95 p-1.5 text-cream shadow-[0_18px_40px_-14px_rgb(19_34_25/0.7)] backdrop-blur">
          <TabLink href={p.homeHref} label={p.labels.home} active={pathname === p.homeHref} icon={<Home className="h-5 w-5" />} />
          <TabLink href={p.shopHref} label={p.labels.shop} active={inShop} icon={<LayoutGrid className="h-5 w-5" />} />
          <TabLink href={p.calculatorHref} label={p.labels.calculator} active={!!isActive(p.calculatorHref)} icon={<Calculator className="h-5 w-5" />} />
          <button
            type="button"
            onClick={openDrawer}
            aria-haspopup="dialog"
            aria-label={p.labels.cartCount.replace("{n}", String(count))}
            className="relative flex h-14 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full text-[0.68rem] font-bold text-cream/80"
          >
            <span className={`relative ${bump ? "animate-cart-bump" : ""}`}>
              <ShoppingBasket className="h-5 w-5" />
              <span className="absolute -right-3 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-wood px-1 text-[0.62rem] font-bold text-ink">{ready ? count : 0}</span>
            </span>
            <span className="max-w-full truncate px-1">{p.labels.cart}</span>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label={p.labels.menu}>
          <div className="absolute inset-0 animate-fade-in bg-forest-950/55 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 flex max-h-[88dvh] animate-fade-up flex-col overflow-y-auto rounded-t-[2rem] bg-cream pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl">
            <div className="sticky top-0 z-10 flex flex-col items-center bg-cream/95 px-5 pb-3 pt-3 backdrop-blur">
              <span className="h-1.5 w-12 rounded-full bg-cream-300" aria-hidden />
              <div className="mt-3 flex w-full items-center justify-between">
                <Logo />
                <button type="button" onClick={() => setMenuOpen(false)} aria-label={p.labels.closeMenu} className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white ring-1 ring-line">
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <form onSubmit={onSearch} role="search" className="mx-5 mt-2 flex h-13 items-center gap-2 rounded-full bg-white pl-5 pr-1.5 ring-1 ring-line">
              <Search className="h-4 w-4 shrink-0 text-stone" />
              <input name="q" type="search" placeholder={p.labels.searchPlaceholder} aria-label={p.labels.search} className="h-12 min-w-0 flex-1 bg-transparent text-base focus:outline-none" />
              <button type="submit" aria-label={p.labels.search} className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-wood text-ink">
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            <div className="px-5 pt-5">
              <p className="kicker mb-3">{p.labels.categories}</p>
              <div className="flex flex-wrap gap-2">
                {p.categories.map((c) => (
                  <Link key={c.key} href={c.href} className="rounded-full bg-white px-4 py-2.5 text-sm font-bold text-forest ring-1 ring-line">
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
            <nav className="grid grid-cols-2 gap-2 px-5 pt-5" aria-label="Mobile">
              {[
                [p.shopHref, p.labels.allProducts],
                [p.calculatorHref, p.labels.calculator],
                [p.deliveryHref, p.labels.delivery],
                [p.blogHref, p.labels.blog],
                [p.aboutHref, p.labels.about],
                [p.faqHref, p.labels.faq],
                [p.contactHref, p.labels.contact],
                [p.trackHref, p.labels.track],
              ].map(([href, label]) => (
                <Link key={href} href={href} className={`rounded-3xl px-4 py-3.5 font-display text-[0.98rem] font-medium ${isActive(href) ? "bg-forest text-cream" : "bg-white text-charcoal ring-1 ring-line"}`}>
                  {label}
                </Link>
              ))}
            </nav>
            <div className="px-5 pt-6">
              <p className="kicker mb-3">{p.labels.country}</p>
              <div className="grid gap-2">
                {p.sites.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => chooseSite(s)}
                    className={`flex cursor-pointer items-center gap-3 rounded-full px-4 py-2.5 text-left text-sm ring-1 ${s.current ? "bg-white ring-forest/30" : "ring-line"}`}
                  >
                    <span className="text-lg">{s.flag}</span>
                    <span className="flex-1">
                      <span className="block font-bold text-charcoal">{s.label}</span>
                      <span className="block text-xs text-stone">{s.sublabel}</span>
                    </span>
                    {s.current && <Check className="h-4 w-4 text-pine" />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function TabLink({ href, label, active, icon }: { href: string; label: string; active: boolean; icon: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex h-14 flex-col items-center justify-center gap-0.5 rounded-full text-[0.68rem] font-bold transition-colors ${active ? "bg-cream text-forest" : "text-cream/80 hover:text-cream"}`}
    >
      {icon}
      <span className="max-w-full truncate px-1">{label}</span>
    </Link>
  );
}

function SiteMenu({
  sites,
  onChoose,
  title,
  notice,
}: {
  sites: HeaderProps["sites"];
  onChoose: (s: HeaderProps["sites"][number]) => void;
  title: string;
  notice: string;
}) {
  return (
    <div className="absolute right-2 top-full z-50 mt-3 w-80 max-w-[calc(100vw-2rem)] animate-fade-in rounded-[1.75rem] bg-white p-2 text-charcoal shadow-[var(--shadow-lift)] ring-1 ring-line">
      <p className="flex items-center gap-2 px-3 pb-2 pt-2 text-xs font-bold text-stone">
        <Globe className="h-3.5 w-3.5" /> {title}
      </p>
      {sites.map((s) => (
        <button
          key={s.id}
          type="button"
          onClick={() => onChoose(s)}
          className={`flex w-full cursor-pointer items-center gap-3 rounded-full px-3 py-2.5 text-left transition hover:bg-sage-100 ${s.current ? "bg-sage-100" : ""}`}
        >
          <span className="text-xl leading-none">{s.flag}</span>
          <span className="flex-1">
            <span className="block text-sm font-bold text-charcoal">{s.label}</span>
            <span className="block text-xs text-stone">{s.sublabel}</span>
          </span>
          {s.current && <Check className="h-4 w-4 text-pine" />}
        </button>
      ))}
      <p className="px-3 pb-2 pt-2 text-xs leading-snug text-stone">{notice}</p>
    </div>
  );
}

/** Announcement line: one message at a time, changing every few seconds. */
function PromoTicker({ messages }: { messages: string[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (messages.length < 2 || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setI((n) => (n + 1) % messages.length), 4500);
    return () => clearInterval(timer);
  }, [messages.length, paused]);
  const msg = messages[i % messages.length];
  return (
    <span className="flex min-w-0 items-center gap-2 font-semibold" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-live="off">
      {!msg.startsWith("❄") && <Sparkles className="h-3.5 w-3.5 shrink-0 text-wood-600" />}
      <span key={i} className="truncate animate-fade-in">{msg}</span>
    </span>
  );
}

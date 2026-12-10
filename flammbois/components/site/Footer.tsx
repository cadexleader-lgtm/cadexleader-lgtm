import type { Lang } from "@/lib/markets";
import Link from "next/link";
import { Landmark, Mail, MessageCircle, Phone, Clock } from "lucide-react";
import { Logo } from "@/components/art/Logo";
import { Instagram, Facebook, Linkedin, Youtube, Tiktok } from "@/components/art/SocialIcons";
import { NewsletterForm } from "./NewsletterForm";
import type { SiteContext } from "@/lib/site-context";
import type { Article } from "@/lib/data/blog";
import { blogPath, categoryPath, legalPath, routePath, type LegalDoc } from "@/lib/sites";
import { fmt, loc } from "@/lib/format";
import { whatsappLink } from "@/lib/whatsapp";
import { ManageCookiesLink } from "@/components/tracking/MetaPixel";

const LEGAL_LABELS: Record<LegalDoc, Record<Lang, string>> = {
  terms: { fr: "Conditions générales de vente", en: "Terms of sale", de: "Allgemeine Geschäftsbedingungen" },
  privacy: { fr: "Politique de confidentialité", en: "Privacy policy", de: "Datenschutzerklärung" },
  shipping: { fr: "Politique de livraison", en: "Delivery policy", de: "Lieferbedingungen" },
  cancellation: { fr: "Politique d'annulation", en: "Cancellation policy", de: "Widerrufsbelehrung" },
  returns: { fr: "Retours et réclamations", en: "Returns & claims", de: "Reklamationen" },
  notice: { fr: "Mentions légales", en: "Legal notice", de: "Impressum" },
  safety: { fr: "Sécurité et utilisation", en: "Fuel safety", de: "Sicherheitshinweise" },
};

export function legalLabel(doc: LegalDoc, lang: Lang) {
  return LEGAL_LABELS[doc][lang];
}

export function Footer({ ctx, articles = [] }: { ctx: SiteContext; articles?: Article[] }) {
  const { site, t, settings, social, market, categories, company } = ctx;
  const wa = whatsappLink(settings.whatsappNumber);
  const hours = loc(settings.businessHours, site.lang);
  const socials = [
    { href: social.instagram, Icon: Instagram, label: "Instagram" },
    { href: social.facebook, Icon: Facebook, label: "Facebook" },
    { href: social.linkedin, Icon: Linkedin, label: "LinkedIn" },
    { href: social.youtube, Icon: Youtube, label: "YouTube" },
    { href: social.tiktok, Icon: Tiktok, label: "TikTok" },
  ].filter((s) => s.href);
  const heading = "mb-5 font-display text-[1.05rem] font-semibold text-wood-100";
  const list = "space-y-2.5 text-[0.92rem] text-cream/70";
  const bullet = "group flex items-center gap-2.5 transition hover:text-cream";
  const dot = <span className="h-1.5 w-1.5 rounded-full bg-wood/70 transition group-hover:w-3 group-hover:bg-wood" aria-hidden />;
  const month = (d: Date | null) =>
    d ? new Intl.DateTimeFormat(site.locale, { month: "short", timeZone: market.timeZone }).format(new Date(d)).replace(".", "") : "";
  const day = (d: Date | null) => (d ? new Intl.DateTimeFormat(site.locale, { day: "2-digit", timeZone: market.timeZone }).format(new Date(d)) : "");

  return (
    <footer className="mt-auto pt-16">
      {/* Newsletter card */}
      <div className="container-page">
        <div className="grid items-center gap-6 rounded-[2.5rem] bg-wood-100 px-6 py-8 sm:px-10 md:grid-cols-[1fr_1.3fr] lg:px-14">
          <div className="flex items-center gap-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/illustrations/foyo.svg" alt="" loading="lazy" className="hidden h-28 w-auto shrink-0 sm:block" />
            <div>
              <p className="font-display text-3xl text-forest sm:text-[2.2rem]">
                {t.home.newsletterTitle} <span className="text-wood">{t.home.newsletterAccent}</span>
              </p>
              <p className="mt-1.5 text-sm text-stone">{t.footer.newsletterText}</p>
            </div>
          </div>
          <NewsletterForm site={site.id} tone="light" labels={{ placeholder: t.footer.emailPlaceholder, subscribe: t.footer.subscribe, consent: t.footer.newsletterConsent }} />
        </div>
      </div>

      <div className="container-page pb-28 pt-4 lg:pb-6">
      <div className="overflow-hidden rounded-[2.5rem] bg-forest-950 text-cream">
        <div className="grid gap-10 px-6 py-14 sm:grid-cols-2 sm:px-10 lg:grid-cols-4 lg:px-14">
          <div>
            <p className={heading}>{t.nav.categories}</p>
            <ul className={list}>
              {categories
                .filter((c) => c.active)
                .map((c) => (
                  <li key={c.id}>
                    <Link className={bullet} href={categoryPath(site, c.id)}>
                      {dot} {loc(c.name, site.lang)}
                    </Link>
                  </li>
                ))}
              <li>
                <Link className={bullet} href={routePath(site, "calculator")}>
                  {dot} {t.nav.calculator}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className={heading}>{t.footer.latest}</p>
            <ul className="space-y-4">
              {articles.map((a) => (
                <li key={a.id}>
                  <Link href={blogPath(site, a.slug)} className="group flex gap-3">
                    <span className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-2xl bg-cream/10 text-cream ring-1 ring-cream/10 transition group-hover:bg-wood">
                      <span className="text-[0.6rem] uppercase leading-none text-cream/70 group-hover:text-white">{month(a.publishedAt)}</span>
                      <span className="text-lg font-semibold leading-tight">{day(a.publishedAt)}</span>
                    </span>
                    <span className="text-[0.88rem] leading-snug text-cream/70 transition group-hover:text-cream">
                      {a.title} <span className="text-wood">{t.footer.readMore}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={heading}>{t.footer.info}</p>
            <ul className={list}>
              {[
                [routePath(site, "about"), t.nav.about],
                [routePath(site, "delivery"), t.nav.delivery],
                [routePath(site, "faq"), t.nav.faq],
                [routePath(site, "track"), t.nav.track],
                [blogPath(site), t.nav.blog],
                [routePath(site, "reviews"), t.home.reviews.kicker],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link className={bullet} href={href}>
                    {dot} {label}
                  </Link>
                </li>
              ))}
              {(["terms", "privacy", "notice"] as LegalDoc[]).map((d) => (
                <li key={d}>
                  <Link className={bullet} href={legalPath(site, d)}>
                    {dot} {legalLabel(d, site.lang)}
                  </Link>
                </li>
              ))}
              <li>
                <ManageCookiesLink label={t.cookies.manage} className={`${bullet} text-left`} />
              </li>
            </ul>
          </div>

          <div>
            <p className={heading}>{t.footer.contactTitle}</p>
            <ul className="space-y-3 text-[0.92rem] text-cream/75">
              {settings.contactEmail && (
                <li>
                  <a href={`mailto:${settings.contactEmail}`} className="flex items-center gap-2.5 text-wood-100 hover:text-cream">
                    <Mail className="h-4 w-4 text-wood" /> {settings.contactEmail}
                  </a>
                </li>
              )}
              {settings.contactPhone && (
                <li>
                  <a href={`tel:${settings.contactPhone.replace(/\s/g, "")}`} className="flex items-center gap-2.5 hover:text-cream">
                    <Phone className="h-4 w-4 text-wood" /> {settings.contactPhone}
                  </a>
                </li>
              )}
              {wa && (
                <li>
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-cream">
                    <MessageCircle className="h-4 w-4 text-wood" /> {t.topbar.whatsapp}
                  </a>
                </li>
              )}
              {hours && (
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-wood" /> {hours}
                </li>
              )}
              <li className="flex items-start gap-2.5">
                <Landmark className="mt-0.5 h-4 w-4 shrink-0 text-wood" /> {t.footer.payment}
              </li>
              <li>
                <Link href={routePath(site, "contact")} className="inline-flex rounded-full bg-wood px-4 py-2 text-sm font-semibold text-ink hover:bg-ember">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
            <div className="mt-6">
              <Logo tone="light" />
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-cream/50">{t.home.transparency.text}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-cream/10">
          <div className="flex flex-col gap-4 px-6 py-5 text-sm text-cream/55 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-14">
            <div className="space-y-1">
              <p>
                {fmt(t.footer.rights, { year: new Date().getFullYear() })} · {market.flag} {fmt(t.footer.market, { country: market.names[site.lang], currency: market.currency })}
              </p>
              {(company.legalName?.trim() || company.supplierName?.trim()) && (
                <p className="text-[0.8rem] text-cream/45">
                  {company.legalName?.trim() && (
                    <>
                      {({ fr: "Vendeur", en: "Seller", de: "Verkäufer" } as const)[site.lang]} : {company.legalName.trim()}
                      {company.registration?.trim() ? ` (${company.registration.trim()})` : ""}
                      {company.address?.trim() ? ` · ${company.address.trim()}` : ""}
                    </>
                  )}
                  {company.legalName?.trim() && company.supplierName?.trim() ? " · " : ""}
                  {company.supplierName?.trim() && (
                    <>{({ fr: "Bois fourni et livré par notre partenaire", en: "Wood supplied and delivered by our partner", de: "Holz geliefert von unserem Partner" } as const)[site.lang]} {company.supplierName.trim()}</>
                  )}
                  {" · "}
                  <Link href={legalPath(site, "notice")} className="underline underline-offset-2 hover:text-cream">
                    {legalLabel("notice", site.lang)}
                  </Link>
                </p>
              )}
            </div>
            {socials.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="sr-only">{t.footer.follow}</span>
                {socials.map(({ href, Icon, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full bg-cream/10 text-cream transition hover:bg-wood hover:text-ink">
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import { headers } from "next/headers";
import { Logo } from "@/components/art/Logo";
import Image from "next/image";
import { AMBIANCE } from "@/lib/illustrations";
import { MarketChoice } from "@/components/chooser/MarketChoice";
import { isMarketActive } from "@/lib/launch";

export const metadata: Metadata = {
  title: "Flammbois — Choisissez votre pays · Land wählen",
  description: "Bois de chauffage, granulés et combustibles livrés en France et en Allemagne. Brennholz, Pellets und Holzbrennstoffe – geliefert in Frankreich und Deutschland.",
  alternates: {
    languages: { "fr-FR": "/fr", "de-DE": "/de", "x-default": "/" },
  },
};

type ChoiceId = "fr" | "de" | "ca" | "us";

function suggest(country: string | null, acceptLanguage: string): ChoiceId {
  const c = (country ?? "").toUpperCase();
  if (c === "DE" || c === "AT" || c === "CH") return "de";
  if (c === "FR" || c === "BE" || c === "LU") return "fr";
  return acceptLanguage.toLowerCase().startsWith("de") ? "de" : "fr";
}

const ALL_CHOICES: Array<{ id: ChoiceId; flag: string; country: string; currency: string; detail: string; options: Array<{ siteId: string; href: string; label: string }> }> = [
  { id: "fr", flag: "🇫🇷", country: "France", currency: "EUR", detail: "Français", options: [{ siteId: "fr", href: "/fr", label: "Continuer en français" }] },
  { id: "de", flag: "🇩🇪", country: "Deutschland", currency: "EUR", detail: "Deutsch", options: [{ siteId: "de", href: "/de", label: "Weiter auf Deutsch" }] },
  {
    id: "ca",
    flag: "🇨🇦",
    country: "Canada",
    currency: "CAD",
    detail: "Français · English",
    options: [
      { siteId: "ca", href: "/ca", label: "Continuer en français" },
      { siteId: "ca-en", href: "/ca/en", label: "Continue in English" },
    ],
  },
  { id: "us", flag: "🇺🇸", country: "United States", currency: "USD", detail: "English", options: [{ siteId: "us", href: "/us", label: "Continue" }] },
];

const SUGGESTED_LABEL: Record<ChoiceId, string> = { fr: "Suggéré", de: "Empfohlen", ca: "Suggéré · Suggested", us: "Suggested" };

export default async function ChooserPage() {
  const h = await headers();
  const suggested = suggest(h.get("x-vercel-ip-country"), h.get("accept-language") ?? "");
  const markets = ALL_CHOICES.filter((m) => isMarketActive(m.id));
  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-forest-950 text-cream">
      <Image src={AMBIANCE.livingRoom} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-950/30 via-forest-950/55 to-forest-950/90" aria-hidden />
      <div className="container-page relative flex flex-1 flex-col py-10">
        <Logo tone="light" />
        <div className="my-auto py-14">
          <p className="kicker bg-cream/10 text-wood-100">La chaleur du bois, livrée · Holzwärme, geliefert</p>
          <h1 className="mt-5 max-w-3xl text-4xl leading-[1.05] sm:text-6xl">
            Choisissez votre pays
            <span className="block text-cream/60">Wählen Sie Ihr Land</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-cream/75">
            Catalogue, prix et livraison sont propres à chaque pays. — Sortiment, Preise und Lieferung gelten je Land.
          </p>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {markets.map((m) => (
              <MarketChoice
                key={m.id}
                flag={m.flag}
                country={m.country}
                currency={m.currency}
                detail={m.detail}
                options={m.options}
                suggested={m.id === suggested}
                suggestedLabel={SUGGESTED_LABEL[m.id]}
              />
            ))}
          </div>
          <p className="mt-8 text-sm text-cream/55">
            Vous pourrez changer de pays à tout moment depuis le menu. — Sie können das Land jederzeit über das Menü wechseln.
          </p>
        </div>
      </div>
    </main>
  );
}

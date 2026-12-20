import type { Lang, MarketId } from "./markets";

export interface HomeSeo {
  title: string;
  description: string;
}

/** Search and share copy for each public market, without overpromising delivery coverage. */
export function homeSeoFor(market: MarketId, lang: Lang): HomeSeo {
  if (market === "ca") {
    return lang === "fr"
      ? {
          title: "Bois de chauffage au Québec | Foyerwood",
          description:
            "Bois de chauffage, bois séché et granulés à précommander dans nos zones au Québec. Vérifiez votre code postal; disponibilité et conditions de livraison sont confirmées avant paiement.",
        }
      : {
          title: "Firewood delivery in Quebec | Foyerwood",
          description:
            "Pre-order firewood, kiln-dried wood and pellets in our Quebec service areas. Check delivery by postal code; availability and terms are confirmed before payment.",
        };
  }

  if (market === "us") {
    return {
      title: "Firewood, pellets & delivery | Foyerwood",
      description:
        "Browse firewood, wood pellets and heating fuels. Check delivery by ZIP code; availability and any delivery charge are confirmed before payment.",
    };
  }

  return {
    title: "Bois de chauffage et granulés | Foyerwood",
    description:
      "Parcourez les bûches, granulés et combustibles. Vérifiez votre code postal pour connaître la zone desservie; les frais éventuels sont précisés sur la facture pro forma, avant paiement.",
  };
}

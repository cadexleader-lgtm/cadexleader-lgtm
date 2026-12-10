// German starter products outside the species × packaging grid (pellets,
// briquettes, kindling, accessories). Same formats as France, German text.
// Prices and costs are starting values to be reviewed in the administration.

import type { SeedProduct } from "./seed-catalog";

export const DE_OTHER_PRODUCTS: SeedProduct[] = [
  {
    market: "de", slug: "holzpellets-palette-66-saecke", category: "pellets", art: "pellets-pallet", species: "softwood",
    moisture: 8, lengthCm: 2.5, packaging: "pallet", unit: "pallet", weightKg: 990, min: 1, price: 42900, cost: 33000, featured: true,
    name: { de: "Holzpellets — Palette mit 66 Säcken" },
    short: { de: "66 Säcke à 15 kg, also 990 kg Pellets." },
    desc: {
      de: "Nadelholzpellets mit 6 mm Durchmesser, geringer Restfeuchte und niedrigem Aschegehalt, für Pelletöfen und -kessel. Folierte Palette mit 66 Säcken à 15 kg: das günstigste Format für die ganze Saison.",
    },
  },
  {
    market: "de", slug: "holzpellets-sack-15-kg", category: "pellets", art: "pellets-bag", species: "softwood",
    moisture: 8, lengthCm: 2.5, packaging: "bag", unit: "bag", weightKg: 15, min: 10, price: 690, cost: 480,
    name: { de: "Holzpellets — Sack 15 kg" },
    short: { de: "Im Sack, ab 10 Säcken." },
    desc: { de: "Dieselben 6-mm-Pellets wie auf unserer Palette, im 15-kg-Sack zum Testen oder Ergänzen Ihres Vorrats. Mindestens 10 Säcke pro Bestellung." },
  },
  {
    market: "de", slug: "holzbriketts-palette-960-kg", category: "briquettes", art: "briquettes", species: "mixed_hardwood",
    moisture: 8, packaging: "pallet", unit: "pallet", weightKg: 960, min: 1, price: 39900, cost: 30000,
    name: { de: "Holzbriketts — Palette 960 kg" },
    short: { de: "96 Pakete à 10 kg, dicht und gleichmäßig." },
    desc: { de: "Ohne Bindemittel aus gepressten Hartholzspänen hergestellt: Diese sehr dichten Briketts brennen lange und hinterlassen wenig Asche. Palette mit 96 Paketen à 10 kg." },
  },
  {
    market: "de", slug: "holzbriketts-paket-10-kg", category: "briquettes", art: "briquettes", species: "mixed_hardwood",
    moisture: 8, packaging: "bag", unit: "pack", weightKg: 10, min: 10, price: 650, cost: 430,
    name: { de: "Holzbriketts — Paket 10 kg" },
    short: { de: "Im Paket, ab 10 Paketen." },
    desc: { de: "Dieselben Briketts im folierten 10-kg-Paket. Mindestens 10 Pakete pro Bestellung." },
  },
  {
    market: "de", slug: "anzuendholz-sack-20-l", category: "kindling", art: "kindling", species: "softwood",
    moisture: 15, lengthCm: 25, packaging: "bag", unit: "bag", weightKg: 3.5, packing: "loose", min: 3, price: 690, cost: 380,
    name: { de: "Anzündholz — Sack 20 L" },
    short: { de: "Fein gespaltenes, sehr trockenes Nadelholz, etwa 3,5 kg." },
    desc: { de: "Fein gespaltenes Nadelholz, mit dem Ihr Feuer in wenigen Minuten brennt. Sack mit 20 L (etwa 3,5 kg)." },
  },
  {
    market: "de", slug: "naturanzuender-holzwolle-100", category: "accessories", art: "starters",
    packaging: "box", unit: "pack", min: 1, price: 1290, cost: 650,
    name: { de: "Natürliche Anzünder — 100 Stück" },
    short: { de: "Holzwolle mit Pflanzenwachs, geruchlos." },
    desc: { de: "Holzwolle mit Pflanzenwachs ummantelt: Ein Anzünder genügt, ohne Erdölprodukte und ohne Geruch." },
  },
  {
    market: "de", slug: "holzfeuchtemessgeraet", category: "accessories", art: "meter",
    packaging: "box", unit: "piece", min: 1, price: 2990, cost: 1600,
    name: { de: "Holzfeuchtemessgerät für Brennholz" },
    short: { de: "Prüfen Sie, ob Ihr Holz unter 20 % Feuchte liegt." },
    desc: { de: "Stecken Sie die Spitzen in eine frisch gespaltene Fläche und lesen Sie die Feuchte ab. Unter 20 % ist das Holz brennfertig. Batterien inklusive." },
  },
  {
    market: "de", slug: "filz-holzkorb", category: "accessories", art: "carrier",
    packaging: "none", unit: "piece", min: 1, price: 3490, cost: 1700,
    name: { de: "Holzkorb aus Filz" },
    short: { de: "Dicker Filz mit Ledergriffen." },
    desc: { de: "Ein Korb aus dickem Filz, um Ihre Scheite zu tragen und neben dem Ofen aufzubewahren. Verstärkte Griffe, flach zusammenlegbar." },
  },
];

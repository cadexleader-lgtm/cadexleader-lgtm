// German legal pages (Germany market). A solid starting point for the
// pre-order model; to be reviewed by a German lawyer before launch.
// Company details come from Administration → Settings → Company.

import type { LegalDoc } from "../sites";
import type { CompanySettings } from "../data/settings";
import type { LegalCtx } from "./legal";

type Args = { name: string; contact: string; co: CompanySettings; c: LegalCtx };

const li = (label: string, value: string | null | undefined) => (value && value.trim() ? `\n- ${label}: ${value.trim()}` : "");

function supplierDe(co: CompanySettings): string | null {
  const name = co.supplierName?.trim();
  if (!name) return null;
  const extra = [co.supplierRegistration?.trim() || null, co.supplierAddress?.trim() || null, co.supplierWebsite?.trim() || null].filter(Boolean);
  return `**${name}**${extra.length ? ` (${extra.join(", ")})` : ""}`;
}

export const DE: Record<LegalDoc, (a: Args) => { title: string; body: string }> = {
  terms: ({ name, contact, co, c }) => ({
    title: "Allgemeine Geschäftsbedingungen",
    body: `## 1. Geltungsbereich

Diese Bedingungen gelten für den Verkauf von Brennholz, Holzbrennstoffen und Zubehör durch **${name}** („Flammbois“) über diese Website, für Lieferungen innerhalb Deutschlands. Kontakt: ${contact}.

## 2. Vorbestellung und Vertragsschluss

Das Absenden einer Vorbestellung auf der Website **ist noch kein Kauf und löst keine Zahlung aus**. Es handelt sich um eine unverbindliche Anfrage, die wir prüfen (Verfügbarkeit, Adresse, Lieferzeit), bevor wir Ihnen eine **Proforma-Rechnung** senden. Der Kaufvertrag kommt zustande, wenn Sie diese Proforma-Rechnung annehmen und Ihre Zahlung auf unserem Konto **eingegangen und geprüft** ist.

## 3. Produkte und Mengen

Jede Produktseite nennt Holzart, Zielfeuchte, Scheitlänge, Verkaufseinheit und den tatsächlichen Inhalt einer Einheit (Volumen oder Gewicht). Holz ist ein Naturprodukt: Sein Aussehen kann variieren. Holzvolumen werden geschichtet gemessen, nach der auf der Produktseite angegebenen Einheit (Ster, Raummeter usw.).

## 4. Preise

Alle Preise verstehen sich in Euro inklusive der gesetzlichen Mehrwertsteuer (derzeit 7 % auf Brennholz und 19 % auf Zubehör)${c.pricesIncludeTax === false ? ", sofern nicht anders angegeben" : ""}. Maßgeblich ist der Preis auf der Proforma-Rechnung, die für den dort genannten Zeitraum gültig ist.

## 5. Zahlung

Die Zahlung erfolgt per **Banküberweisung (SEPA)** oder **PayPal**, ausschließlich an die auf der Proforma-Rechnung angegebenen Daten. Eine Bestellung gilt nie aufgrund einer bloßen Mitteilung als bezahlt, sondern erst nach Eingang und Prüfung des Betrags. Flammbois wird Sie nie bitten, auf anderem Weg oder auf ein anderes Konto zu zahlen.

## 6. Lieferung

Die Lieferung erfolgt durch unseren Partnerlieferanten${supplierDe(co) ? ` ${supplierDe(co)}` : ""} in den Liefergebieten gemäß unseren [Lieferbedingungen](./lieferbedingungen). Sie ist zu den auf der Website angezeigten und auf der Proforma-Rechnung genannten Bedingungen kostenlos.

## 7. Widerrufsrecht

Verbrauchern steht ein gesetzliches **Widerrufsrecht von 14 Tagen** zu. Einzelheiten und das Muster-Widerrufsformular finden Sie in der [Widerrufsbelehrung](./widerruf). Vor der Zahlung können Sie Ihre Vorbestellung jederzeit kostenlos stornieren.

## 8. Gewährleistung und Reklamationen

Es gelten die gesetzlichen Mängelrechte nach §§ 434 ff. BGB. Bitte prüfen Sie die Lieferung im Beisein des Fahrers. Reklamationen bearbeiten wir gemäß der Seite [Reklamationen](./reklamationen).

## 9. Datenschutz

Ihre Daten werden gemäß unserer [Datenschutzerklärung](./datenschutz) verarbeitet.

## 10. Streitigkeiten und anwendbares Recht

Bei Schwierigkeiten wenden Sie sich bitte zuerst an uns: Wir suchen immer eine gütliche Lösung. Es gilt deutsches Recht unter Ausschluss des UN-Kaufrechts; zwingende Verbraucherschutzvorschriften des Staates, in dem Sie Ihren gewöhnlichen Aufenthalt haben, bleiben unberührt.`,
  }),

  privacy: ({ name, contact }) => ({
    title: "Datenschutzerklärung",
    body: `## Verantwortlicher

**${name}** — ${contact}.

## Welche Daten wir verarbeiten

- **Vorbestellung:** Name, E-Mail, Telefon, Lieferadresse, Hinweise, Produkte und Mengen.
- **Rechner:** Antworten im Fragebogen und nur die ersten 3 Stellen der Postleitzahl, ohne Identifikationsdaten.
- **Newsletter:** E-Mail-Adresse, wenn Sie sich anmelden.
- **Kontakt und Bewertungen:** die Angaben, die Sie uns übermitteln.

## Zwecke und Rechtsgrundlagen

- Bearbeitung Ihrer Vorbestellung, Erstellung der Proforma-Rechnung und Organisation der Lieferung (Art. 6 Abs. 1 lit. b DSGVO).
- Kontakt per WhatsApp, Telefon oder E-Mail zu Ihrer Bestellung (Art. 6 Abs. 1 lit. b DSGVO).
- Erfüllung handels- und steuerrechtlicher Aufbewahrungspflichten (Art. 6 Abs. 1 lit. c DSGVO).
- Versand des Newsletters (Einwilligung, Art. 6 Abs. 1 lit. a DSGVO, jederzeit widerruflich).
- Verbesserung unserer Schätzungen anhand anonymer Statistiken des Rechners (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO).

## Empfänger

- Unser **Partnerlieferant**, ausschließlich zur Vorbereitung und Lieferung Ihrer Bestellung.
- Unsere technischen Dienstleister: Hosting der Website (Vercel) und Datenbank, mit denen Auftragsverarbeitungsverträge bestehen.
- **WhatsApp (Meta)**, wenn Sie sich entscheiden, über diesen Messenger mit uns zu kommunizieren.

Wir verkaufen Ihre Daten nie. Soweit Daten außerhalb der Europäischen Union verarbeitet werden, stützen sich diese Übermittlungen auf das EU-US Data Privacy Framework bzw. die Standardvertragsklauseln der Europäischen Kommission.

## Speicherdauer

- Bestelldaten: 10 Jahre (handels- und steuerrechtliche Aufbewahrungspflichten, § 147 AO, § 257 HGB).
- Interessenten- und Kontaktdaten: 3 Jahre nach dem letzten Austausch.
- Newsletter: bis zu Ihrer Abmeldung.

## Cookies und lokale Speicherung

Die Website speichert Ihre Länderauswahl (technisches Cookie) und den Inhalt Ihrer Vorbestellung in Ihrem Browser (lokaler Speicher); dies ist für den Betrieb unbedingt erforderlich (§ 25 Abs. 2 TDDDG).

**Werbe-Cookies (Meta): standardmäßig deaktiviert.** Nur wenn Sie im Banner auf „Akzeptieren“ klicken (Einwilligung nach § 25 Abs. 1 TDDDG und Art. 6 Abs. 1 lit. a DSGVO), verwenden wir das Pixel von Meta Platforms (Facebook, Instagram), um die Wirkung unserer Anzeigen zu messen: Seitenaufrufe, hinzugefügte Produkte und gesendete Vorbestellungen. Meta kann diese Informationen Ihrem Facebook- oder Instagram-Konto zuordnen und sie außerhalb der EU verarbeiten. Lehnen Sie ab, wird nichts geladen. Sie können Ihre Entscheidung jederzeit über den Link „Cookie-Einstellungen“ unten auf jeder Seite ändern.

## Ihre Rechte

Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit sowie auf Widerspruch und Widerruf einer Einwilligung. Schreiben Sie uns dazu (${contact}). Sie können sich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren, insbesondere bei der Behörde Ihres Bundeslandes.`,
  }),

  shipping: ({ c }) => ({
    title: "Lieferbedingungen",
    body: `## Liefergebiete

Wir liefern in die von unserem Partnerlieferanten abgedeckten Gebiete in Deutschland. Die belieferten Postleitzahlgebiete stehen auf der Seite Lieferung, und die Website prüft Ihre Postleitzahl **vor** dem Absenden der Vorbestellung.

## Kostenlose Lieferung

${c.freeFrom ? `Ab einem Bestellwert von **${c.freeFrom}** ist die Lieferung in den Liefergebieten kostenlos.` : "In den Liefergebieten ist die Lieferung kostenlos."} Bei geringerem Bestellwert, abgelegenen Gebieten oder besonderer Zufahrt stehen eventuelle Kosten auf der Proforma-Rechnung – vor jeder Zahlung.

## Lieferzeiten

Die voraussichtliche Lieferzeit wird bei der Adressprüfung angezeigt. Den Liefertermin vereinbaren wir nach Zahlungseingang mit Ihnen. In Zeiten hoher Nachfrage (Winterbeginn) kann sich die Lieferzeit verlängern.

## Zufahrt

- Das Lieferfahrzeug (Kipper oder LKW mit Hebebühne) muss die Abladestelle erreichen können.
- Geben Sie Einschränkungen in Ihren Hinweisen an: enge Straße, Steigung, Tor, begrenzte Durchfahrtshöhe, weicher Untergrund.
- Loses Holz wird so nah wie möglich an der Zufahrt abgeladen, Paletten an einer zugänglichen Stelle abgestellt. Das Aufschichten ist nicht inbegriffen.

## Annahme

Prüfen Sie die Ware im Beisein des Fahrers und vermerken Sie Mängel auf dem Lieferschein. Sind Sie am vereinbarten Tag nicht anwesend oder ist die Zufahrt nicht möglich, kann eine erneute Lieferung berechnet werden.`,
  }),

  cancellation: ({ name, contact, co }) => ({
    title: "Widerrufsbelehrung",
    body: `## Stornierung vor der Zahlung

Solange die Proforma-Rechnung nicht bezahlt ist, können Sie Ihre Vorbestellung **jederzeit kostenlos** stornieren oder ändern. Schreiben Sie uns einfach mit Ihrer Referenz.

## Widerrufsrecht

Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag, an dem Sie oder ein von Ihnen benannter Dritter, der nicht der Beförderer ist, die Waren in Besitz genommen haben bzw. hat.

Um Ihr Widerrufsrecht auszuüben, müssen Sie uns (**${name}**${co.address?.trim() ? `, ${co.address.trim()}` : ""}; ${contact}) mittels einer eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder eine E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren. Sie können dafür das unten stehende Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist. Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die Ausübung des Widerrufsrechts vor Ablauf der Widerrufsfrist absenden.

## Folgen des Widerrufs

Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen erhalten haben, einschließlich der Lieferkosten (mit Ausnahme der zusätzlichen Kosten, die sich daraus ergeben, dass Sie eine andere Art der Lieferung als die von uns angebotene, günstigste Standardlieferung gewählt haben), unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über Ihren Widerruf dieses Vertrags bei uns eingegangen ist. Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das Sie bei der ursprünglichen Transaktion eingesetzt haben, es sei denn, mit Ihnen wurde ausdrücklich etwas anderes vereinbart; in keinem Fall werden Ihnen wegen dieser Rückzahlung Entgelte berechnet.

Wir holen die Waren ab. Sie tragen die unmittelbaren Kosten der Rücksendung der Waren; diese hängen von Menge und Gewicht ab und betragen bei loser Ware oder Paletten erfahrungsgemäß etwa 50 bis 150 €. Wir können die Rückzahlung verweigern, bis wir die Waren wieder zurückerhalten haben. Sie müssen für einen etwaigen Wertverlust der Waren nur aufkommen, wenn dieser Wertverlust auf einen zur Prüfung der Beschaffenheit, Eigenschaften und Funktionsweise der Waren nicht notwendigen Umgang mit ihnen zurückzuführen ist (zum Beispiel verbranntes oder verbautes Holz).

## Muster-Widerrufsformular

(Wenn Sie den Vertrag widerrufen wollen, dann füllen Sie bitte dieses Formular aus und senden Sie es zurück.)

- An: ${name}${co.address?.trim() ? `, ${co.address.trim()}` : ""}${co.email?.trim() ? `, ${co.email.trim()}` : ""}
- Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über den Kauf der folgenden Waren (*)
- Bestellt am (*) / erhalten am (*)
- Name des/der Verbraucher(s)
- Anschrift des/der Verbraucher(s)
- Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier)
- Datum

(*) Unzutreffendes streichen.

## Stornierung durch uns

Wird ein Produkt unverfügbar oder ist die Lieferung unmöglich, informieren wir Sie sofort und erstatten Ihnen alle gezahlten Beträge vollständig.`,
  }),

  returns: () => ({
    title: "Reklamationen",
    body: `## Ein Problem melden

Bitte melden Sie sich möglichst **innerhalb von 48 Stunden** nach der Lieferung, mit Ihrer Bestellreferenz und Fotos. Wir bearbeiten jede Reklamation gemeinsam mit unserem Partnerlieferanten und antworten schnell. Ihre gesetzlichen Gewährleistungsrechte bleiben davon unberührt.

## Geliefertes Volumen

Das Volumen wird **geschichtet** gemessen, nach der Einheit auf der Produktseite (Ster, Raummeter usw.). Schichten Sie das Holz bei Beanstandungen dicht auf und fotografieren Sie den Stapel mit sichtbarem Maßband.

## Restfeuchte

Die Restfeuchte wird im Kern eines **frisch gespaltenen** Scheits an mehreren Scheiten mit einem Feuchtemessgerät gemessen. Eine Messung an der Oberfläche ist nicht aussagekräftig.

## Lösungen

Je nach Fall: Nachlieferung, Ersatz, Gutschrift oder Erstattung. Unsere Zusagen gelten zusätzlich zu Ihren gesetzlichen Rechten.`,
  }),

  notice: ({ name, co, c }) => ({
    title: "Impressum",
    body: `## Angaben gemäß § 5 DDG

- **${name}**${co.tradeName && co.legalName && co.tradeName !== co.legalName ? `, handelnd unter **${co.tradeName}**` : ""}${li("Anschrift", co.address)}${li("Handelsregister / Registernummer", co.registration)}${li("Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG", co.vatNumber)}${li("E-Mail", c.contactEmail || co.email)}${li("Telefon und WhatsApp", c.whatsapp)}${li("Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV", co.publisher)}
${co.host?.trim() ? `
## Hosting

${co.host.trim()}
` : ""}${co.mediator?.trim() ? `
## Verbraucherstreitbeilegung

${co.mediator.trim()}
` : ""}
## Wer macht was

- **Verkauf und Kundenbetreuung:** ${name} präsentiert die Produkte, nimmt Vorbestellungen entgegen, erstellt die Proforma-Rechnung und bleibt von Anfang bis Ende Ihr Ansprechpartner, auch bei Problemen oder Erstattungen.
- **Zahlung:** per Überweisung (SEPA) oder PayPal, ausschließlich an die Daten auf Ihrer Proforma-Rechnung${c.beneficiary?.trim() ? ` (Kontoinhaber: **${c.beneficiary.trim()}**)` : ""}.
- **Beschaffung und Lieferung:** ${supplierDe(co) ? `Das Holz wird von unserem Partnerlieferanten ${supplierDe(co)} bereitgestellt, vorbereitet und geliefert.` : "Das Holz wird von unserem Partnerlieferanten bereitgestellt, vorbereitet und geliefert."} ${name} hat kein eigenes Lager.

## Urheberrecht

Texte, Bilder, Logos und grafische Elemente dieser Website sind geschützt. Jede Vervielfältigung ohne Genehmigung ist untersagt.`,
  }),

  safety: () => ({
    title: "Sicherheit und richtige Verwendung von Brennstoffen",
    body: `## Den richtigen Brennstoff verwenden

- Verbrennen Sie jeden Brennstoff nur in einem dafür geeigneten Ofen: Pellets ausschließlich im Pelletofen oder -kessel, Holzbriketts gemäß der Anleitung Ihres Ofens.
- Verbrennen Sie niemals behandeltes, lackiertes oder beschichtetes Holz, Spanplatten oder Abfälle: Das ist verboten (1. BImSchV), die Rauchgase sind giftig und verschmutzen den Schornstein.
- Halten Sie die vom Hersteller angegebene maximale Brennstoffmenge ein.

## Schornstein

Lassen Sie Ihre Feuerstätte und den Schornstein regelmäßig vom zuständigen Schornsteinfeger prüfen und reinigen (Feuerstättenschau, Kehrbuch). Trockenes Holz (unter 20 % Restfeuchte, wie von der 1. BImSchV gefordert) verringert Ablagerungen deutlich.

## Melder

Rauchwarnmelder sind in Deutschland in Wohnungen vorgeschrieben (Landesbauordnungen). Ein Kohlenmonoxid-Melder in der Nähe von Feuerstätten wird dringend empfohlen.

## Asche und Lagerung

- Asche kann mehrere Tage heiß bleiben: Bewahren Sie sie in einem **geschlossenen Metalleimer** im Freien auf, fern von brennbaren Materialien.
- Lagern Sie Holz und Pellets trocken und mit Abstand zu Wärmequellen.
- Halten Sie Kinder und Haustiere von brennenden Öfen fern.

## Luftqualität

Richtiges Anzünden (von oben), trockenes Holz und ein effizienter Ofen senken die Feinstaubemissionen deutlich. Informieren Sie sich über mögliche örtliche Einschränkungen.`,
  }),
};

import type { Metadata } from "next";
import Link from "next/link";
import { Check, CheckCircle2, FileText, Landmark, Mail, MapPin, MessageCircle, Phone, Route, ShieldCheck, Smartphone, Wallet } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";
import { ClearCartOnMount, WhatsappOptIn } from "@/components/cart/ConfirmationClient";
import { TrackOnce } from "@/components/tracking/MetaPixel";
import { ButtonLink, btn } from "@/components/ui";
import { loadSite } from "@/lib/site-context";
import { getActiveQuotation, getOrderForCustomer, quotationTotal } from "@/lib/data/orders";
import { getSetting } from "@/lib/data/settings";
import { hasAnyPayment, paymentMethods } from "@/lib/payment";
import { smsLink, stageOf } from "@/lib/customer-messages";
import { CUSTOMER_STEPS, customerStepIndex } from "@/lib/order-status";
import { routePath } from "@/lib/sites";
import { siteUrl } from "@/lib/site-url";
import { fmt, formatDate, money } from "@/lib/format";
import { isSaleUnit, unitLabel } from "@/lib/energy";
import { HeroBackdrop } from "@/components/site/HeroBackdrop";
import { AMBIANCE } from "@/lib/illustrations";

type Props = { params: Promise<{ site: string; ref: string }>; searchParams: Promise<{ t?: string }> };

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function ConfirmationPage({ params, searchParams }: Props) {
  const { site: id, ref } = await params;
  const { t: token } = await searchParams;
  const { site, t, settings, market } = await loadSite(id);
  const data = await getOrderForCustomer(decodeURIComponent(ref), token ?? "");

  if (!data || data.order.marketId !== site.market) {
    return (
      <div className="container-page py-24 text-center">
        <p className="font-display text-3xl text-forest">{t.confirmation.notFound}</p>
        <ButtonLink href={routePath(site, "track")} className="mt-6">{t.track.title}</ButtonLink>
      </div>
    );
  }
  const { order, items } = data;
  const lang = site.lang;
  const unit = (u: string, q: number) => (isSaleUnit(u) ? unitLabel(u, lang, q) : u);
  const address = `${order.addressLine}, ${order.postalCode} ${order.city}`;
  const total = money(site, order.subtotalCents - (order.discountCents ?? 0), order.currency);
  const tk = token ?? "";
  const [quote, billingAll] = await Promise.all([getActiveQuotation(order.id), getSetting("billing")]);
  const pf = quote?.number ?? null;
  const billing = billingAll[order.marketId];
  const stage = stageOf(order.status);
  const stepIndex = customerStepIndex(order.status);
  const dueCents = quote ? quotationTotal(quote) : order.subtotalCents - (order.discountCents ?? 0);
  const pay = paymentMethods(billing, dueCents, order.currency);
  const due = money(site, quote ? quotationTotal(quote) : order.subtotalCents - (order.discountCents ?? 0), order.currency);
  const pfPath = pf ? `/documents/proforma/${encodeURIComponent(pf)}?t=${encodeURIComponent(tk)}` : null;
  const c = t.confirmation;

  // E-mail to the shop, fully written: the customer only presses "Send".
  const emailBody = [
    fmt(c.emailIntro, { ref: order.reference, pf: pf ?? "—" }),
    "",
    ...(pfPath ? [c.emailProformaLink, `${siteUrl()}${pfPath}`, ""] : []),
    ...items.map((i) => `- ${i.quantity} ${unit(i.unit, i.quantity)} — ${i.productName}`),
    fmt(c.emailTotal, { amount: total }),
    "",
    c.emailContact,
    order.customerName,
    address,
    order.customerPhone,
    ...(order.customerWhatsapp ? [fmt(c.emailWhatsapp, { phone: order.customerWhatsapp })] : []),
    order.customerEmail,
    "",
    c.emailThanks,
    order.customerName,
  ].join("\n");
  const emailSubject = pf ? `${fmt(c.emailSubject, { ref: order.reference })} — ${c.proformaNumber} ${pf}` : fmt(c.emailSubject, { ref: order.reference });
  const emailHref = settings.contactEmail
    ? `mailto:${settings.contactEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`
    : null;
  // The customer chooses: WhatsApp or e-mail, both with the message already written.
  const waHref = whatsappLink(settings.whatsappNumber, emailBody);
  // SMS: a short message (long texts are split or refused by some phones).
  const smsHref = smsLink(settings.contactPhone || settings.whatsappNumber, fmt(c.smsBody, {
    ref: order.reference,
    pf: pf ?? order.reference,
    url: pfPath ? `${siteUrl()}${pfPath}` : "",
    name: order.customerName,
  }));
  const contactHref = `${routePath(site, "contact")}?ref=${encodeURIComponent(order.reference)}&t=${encodeURIComponent(tk)}`;
  const phoneHref = settings.contactPhone ? `tel:${settings.contactPhone.replace(/[^\d+]/g, "")}` : null;
  const trackHref = `${routePath(site, "track")}?ref=${encodeURIComponent(order.reference)}`;
  const payDoneText = fmt(c.payDoneBody, { amount: due, ref: order.reference, pf: pf ?? order.reference, name: order.customerName });
  const payDoneHref = settings.contactEmail
    ? `mailto:${settings.contactEmail}?subject=${encodeURIComponent(fmt(c.payDoneSubject, { ref: order.reference }))}&body=${encodeURIComponent(payDoneText)}`
    : null;
  const payDoneWa = whatsappLink(settings.whatsappNumber, payDoneText);
  const waBtn = "inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-[#1f7a4d] px-6 text-base font-semibold text-white transition hover:bg-[#1a6942]";
  const outlineBtn = "inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full px-6 text-base font-semibold text-cream ring-1 ring-cream/35 transition hover:bg-cream/10";
  const twoWays = (wa: string | null, mail: string | null, waLabel: string, mailLabel: string) => (
    <div className={`grid gap-3 ${wa && mail ? "sm:grid-cols-2" : ""}`}>
      {wa && (
        <a href={wa} target="_blank" rel="noopener noreferrer" className={waBtn}>
          <MessageCircle className="h-5 w-5" /> {waLabel}
        </a>
      )}
      {mail && (
        <a href={mail} className={wa ? outlineBtn : btn("wood", "lg", "h-14 w-full")}>
          <Mail className="h-5 w-5" /> {mailLabel}
        </a>
      )}
    </div>
  );
  const proformaCard = pfPath && (
    <a href={pfPath} target="_blank" rel="noopener" className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl bg-cream p-4 text-ink transition hover:bg-white">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-wood-100 text-wood-600">
        <FileText className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs uppercase tracking-wider text-stone">{c.proformaNumber}</span>
        <span className="block break-all font-mono text-[0.95rem] font-semibold">{pf}</span>
      </span>
      <span className="w-full text-sm font-semibold underline underline-offset-4 sm:w-auto">{c.viewProforma} →</span>
    </a>
  );
  const waQuick = whatsappLink(settings.whatsappNumber, `${fmt(c.emailSubject, { ref: order.reference })} — ${order.customerName}`);
  const callRow = (
    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-cream/10 pt-4 text-sm">
      {phoneHref && (
        <span className="flex w-full flex-wrap items-center gap-x-3 gap-y-2 sm:w-auto">
          <span className="text-cream/70">{c.orCall}</span>
          <a href={phoneHref} className="inline-flex h-11 items-center gap-2 rounded-[3px] px-4 font-semibold text-cream ring-1 ring-cream/30 transition hover:bg-cream/10">
            <Phone className="h-4 w-4 text-wood" /> <span className="tabular-nums">{settings.contactPhone}</span>
          </a>
        </span>
      )}
      {stage !== "received" && waQuick && (
        <a href={waQuick} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-[3px] px-4 font-semibold text-cream ring-1 ring-cream/30 transition hover:bg-cream/10">
          <MessageCircle className="h-4 w-4 text-wood" /> WhatsApp
        </a>
      )}
      <Link href={contactHref} className="text-cream/70 underline underline-offset-4 hover:text-cream">
        {c.orSite}
      </Link>
    </div>
  );
  const phonePlaceholder = site.market === "fr" ? "+33 6 12 34 56 78" : site.market === "de" ? "+49 151 23456789" : site.market === "us" ? "+1 212 555 0123" : "+1 514 555 0123";

  return (
    <>
      {/* Meta "Lead": one pre-order sent (only counted with the visitor's consent, once per order). */}
      {stage === "received" && <TrackOnce id={order.reference} event="Lead" params={{ value: Math.round(dueCents) / 100, currency: order.currency }} />}
      {/* Only right after ordering: a later visit (link in an e-mail) must not empty a new cart. */}
      {stage === "received" && Date.now() - new Date(order.createdAt).getTime() < 2 * 3600_000 && <ClearCartOnMount reference={order.reference} />}
      <section className="relative isolate overflow-hidden bg-forest-950 text-cream">
        <HeroBackdrop src={AMBIANCE.livingRoom} />
        <div className={`container-page relative ${stage === "received" ? "py-8 sm:py-12" : "py-14 sm:py-20"}`}>
          <span className={`${stage === "received" ? "hidden" : "flex"} h-14 w-14 items-center justify-center rounded-2xl bg-wood text-ink`}>
            <CheckCircle2 className="h-7 w-7" />
          </span>
          <h1 className={`max-w-3xl leading-tight ${stage === "received" ? "text-[1.9rem] sm:text-5xl" : "mt-6 text-4xl sm:text-5xl"}`}>{stage === "received" ? c.title : fmt(c.orderTitle, { ref: order.reference })}</h1>
          <p className={`mt-3 text-lg text-cream/75 ${stage === "received" ? "hidden sm:block" : ""}`}>{stage === "received" ? c.subtitle : c.bookmark}</p>
          <div className={`${stage === "received" ? "mt-4 px-5 py-3 sm:mt-8 sm:px-6 sm:py-4" : "mt-8 px-6 py-4"} inline-flex flex-col rounded-2xl bg-cream/[0.08] ring-1 ring-cream/20`}>
            <span className="text-xs uppercase tracking-wider text-cream/60">{t.confirmation.reference}</span>
            <span className="mt-1 font-mono text-2xl font-semibold tracking-wide text-wood-100 sm:text-3xl">{order.reference}</span>
          </div>
          {stage === "received" && (waHref || emailHref || smsHref) && (
            <div className="mt-5 max-w-2xl rounded-2xl bg-cream p-5 text-ink shadow-[0_24px_50px_-24px_rgb(0_0_0/0.7)] ring-4 ring-wood sm:p-6">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-wood-600">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-wood opacity-75 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-wood" />
                </span>
                {c.confirmNowKicker}
              </p>
              <p className="mt-2 font-display text-[1.6rem] leading-tight sm:text-3xl">{c.confirmNowTitle}</p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-charcoal/80">{c.confirmNowText}</p>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                {waHref && (
                  <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#1f7a4d] px-5 text-base font-semibold text-white transition hover:bg-[#1a6942]">
                    <MessageCircle className="h-5 w-5" /> WhatsApp
                  </a>
                )}
                {smsHref && (
                  <a href={smsHref} className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-forest px-5 text-base font-semibold text-cream transition hover:bg-pine">
                    <Smartphone className="h-5 w-5" /> SMS
                  </a>
                )}
                {emailHref && (
                  <a href={emailHref} className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-wood px-5 text-base font-semibold text-ink transition hover:bg-ember">
                    <Mail className="h-5 w-5" /> E-mail
                  </a>
                )}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-stone">{c.sendHint}</p>
            </div>
          )}
          {stage !== "cancelled" && (
            <ol aria-label={c.progress} className="mt-8 grid max-w-3xl gap-2 sm:grid-cols-5">
              {CUSTOMER_STEPS.map((st, i) => {
                const done = i < stepIndex;
                const current = i === stepIndex;
                return (
                  <li
                    key={st.key}
                    aria-current={current ? "step" : undefined}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-[0.8rem] leading-snug ring-1 ${
                      current ? "bg-wood text-ink ring-wood" : done ? "bg-cream/10 text-cream ring-cream/20" : "text-cream/50 ring-cream/10"
                    }`}
                  >
                    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.7rem] font-semibold ${current ? "bg-ink text-wood" : done ? "bg-wood text-ink" : "ring-1 ring-cream/30"}`}>
                      {done ? <Check className="h-3 w-3" /> : i + 1}
                    </span>
                    {st.label[lang]}
                  </li>
                );
              })}
            </ol>
          )}
          <div className="mt-10 max-w-2xl space-y-4">
            {stage === "pay" && (
              <div className="rounded-2xl bg-cream/[0.06] p-6 ring-1 ring-wood/60">
                <p className="font-display text-2xl">{c.stages.pay.title}</p>
                <p className="mt-2 text-cream/75">{c.stages.pay.text}</p>
                <dl className="mt-5 overflow-hidden rounded-xl bg-cream text-ink">
                  <div className="flex items-baseline justify-between gap-4 border-b border-line px-4 py-3">
                    <dt className="text-sm text-stone">{c.payAmount}</dt>
                    <dd className="font-display text-2xl tabular-nums">{due}</dd>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line px-4 py-3">
                    <dt className="text-sm text-stone">{c.payRef}</dt>
                    <dd className="break-all font-mono font-semibold text-wood-600">{pf ?? order.reference}</dd>
                  </div>
                  {quote?.validUntil && (
                    <div className="border-b border-line px-4 py-2.5 text-sm font-semibold text-wood-600">{fmt(c.payBefore, { date: formatDate(quote.validUntil, site.locale) })}</div>
                  )}
                  <div className="px-4 py-3">
                    <dt className="text-sm font-semibold text-charcoal">{c.payChoose}</dt>
                    {!hasAnyPayment(pay) && <dd className="mt-2 text-sm text-stone">{c.payBankMissing}</dd>}
                  </div>
                  {pay.interac && (
                    <div className="border-t border-line px-4 py-3">
                      <dt className="flex items-center gap-2 font-semibold"><Smartphone className="h-4 w-4 text-wood-600" /> {c.payInterac}</dt>
                      <dd className="mt-1.5 space-y-1 text-sm">
                        <p>{c.payInteracTo} <strong className="break-all">{pay.interac}</strong></p>
                        <p className="text-stone">{fmt(c.payInteracHint, { ref: pf ?? order.reference })}</p>
                      </dd>
                    </div>
                  )}
                  {pay.paypal && (
                    <div className="border-t border-line px-4 py-3">
                      <dt className="flex items-center gap-2 font-semibold"><Wallet className="h-4 w-4 text-wood-600" /> PayPal</dt>
                      <dd className="mt-1.5 space-y-2 text-sm">
                        {pay.paypal.link && (
                          <a href={pay.paypal.link} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-[#ffc439] px-5 font-semibold text-[#111] transition hover:brightness-95">
                            {fmt(c.payPaypalCta, { amount: due })}
                          </a>
                        )}
                        {pay.paypal.email && <p>{c.payPaypalTo} <strong className="break-all">{pay.paypal.email}</strong></p>}
                        <p className="text-stone">{fmt(c.payPaypalHint, { ref: pf ?? order.reference })}</p>
                      </dd>
                    </div>
                  )}
                  {pay.bank && (
                    <div className="border-t border-line px-4 py-3">
                      <dt className="flex items-center gap-2 font-semibold"><Landmark className="h-4 w-4 text-wood-600" /> {c.payBank}</dt>
                      <dd className="mt-1.5 space-y-1 text-sm">
                        {pay.bank.beneficiary && <p>{c.payBeneficiary} : <strong>{pay.bank.beneficiary}</strong></p>}
                        {pay.bank.details && <p className="whitespace-pre-line font-mono text-[0.85rem]">{pay.bank.details}</p>}
                      </dd>
                    </div>
                  )}
                </dl>
                <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-cream/65"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-wood" /> {c.paySecurity}</p>
                {proformaCard}
                {(payDoneWa || payDoneHref) && (
                  <div className="mt-5">
                    <p className="mb-3 flex items-center gap-2 font-semibold"><Check className="h-5 w-5 text-wood" /> {c.payDone}</p>
                    {twoWays(payDoneWa, payDoneHref, c.notifyWhatsapp, c.notifyEmail)}
                    <p className="mt-2 text-xs text-cream/60">{c.sendHint}</p>
                  </div>
                )}
                {callRow}
              </div>
            )}
            {(stage === "paid" || stage === "shipping" || stage === "delivered" || stage === "cancelled") && (
              <div className="rounded-2xl bg-cream/[0.06] p-6 ring-1 ring-cream/15">
                <p className="font-display text-2xl">{c.stages[stage].title}</p>
                <p className="mt-2 text-cream/75">{c.stages[stage].text}</p>
                {proformaCard}
                {callRow}
              </div>
            )}
            {stage === "received" && (
            <div className="rounded-2xl bg-cream/[0.06] p-6 ring-1 ring-cream/15">
              <p className="font-display text-2xl">{c.proformaReadyTitle}</p>
              <p className="mt-2 text-cream/75">{emailHref || waHref || smsHref ? c.proformaReadyText : c.noEmailText}</p>
              {proformaCard}
              {!(emailHref || waHref || smsHref) && (
                <div className="mt-5">
                  <Link href={contactHref} className={btn("wood", "lg", "w-full sm:w-auto")}>
                    <Mail className="h-5 w-5" /> {c.writeSite}
                  </Link>
                </div>
              )}
              {callRow}
            </div>
            )}
            {stage !== "delivered" && stage !== "cancelled" && (
            <WhatsappOptIn
              site={site.id}
              reference={order.reference}
              token={tk}
              current={order.customerWhatsapp}
              placeholder={phonePlaceholder}
              labels={{
                title: c.whatsappOptTitle,
                text: c.whatsappOptText,
                onFile: c.whatsappOnFile,
                change: c.whatsappChange,
                save: c.whatsappSave,
                field: t.preorder.fields.whatsapp,
              }}
            />
            )}
            <Link href={trackHref} className="inline-flex items-center gap-2 text-sm font-semibold text-cream underline decoration-cream/30 underline-offset-[6px] hover:decoration-cream">
              <Route className="h-4 w-4 text-wood" /> {c.trackCta}
            </Link>
          </div>
        </div>
      </section>

      <div className="container-page grid gap-8 py-14 lg:grid-cols-[1fr_420px]">
        <section>
          <h2 className="text-3xl text-forest">{t.confirmation.next}</h2>
          <ol className="mt-6 space-y-4">
            {t.confirmation.steps.map((s, i) => (
              <li key={s} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-line">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest font-semibold text-cream">{i + 1}</span>
                <p className="pt-1.5 text-charcoal/85">{s}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex items-start gap-3 rounded-xl bg-sage-100/70 p-4 text-sm text-pine">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" /> {t.confirmation.security}
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/illustrations/cosy-stove.svg" alt={t.home.cosyAlt} className="mx-auto mt-10 block w-full max-w-[520px]" />
        </section>
        <aside className="card h-fit p-6">
          <h2 className="font-display text-2xl text-forest">{t.confirmation.summary}</h2>
          <ul className="mt-4 divide-y divide-line text-[0.95rem]">
            {items.map((i) => (
              <li key={i.id} className="flex justify-between gap-3 py-2.5">
                <span>
                  {i.quantity} {unit(i.unit, i.quantity)} — {i.productName}
                </span>
                <span className={`shrink-0 tabular-nums ${i.isGift ? "font-semibold text-wood-600" : ""}`}>{i.isGift ? t.promo.free : money(site, i.lineTotalCents, order.currency)}</span>
              </li>
            ))}
          </ul>
          {order.discountCents > 0 && (
            <div className="mt-3 flex justify-between text-[0.95rem] text-success">
              <span>{fmt(t.promo.discountLine, { pct: Number(order.discountPercent) })}</span>
              <span className="tabular-nums">−{money(site, order.discountCents, order.currency)}</span>
            </div>
          )}
          <div className="mt-3 flex justify-between border-t border-line pt-3 font-semibold">
            <span>{t.preorder.total}</span>
            <span className="tabular-nums text-forest">{total}</span>
          </div>
          <p className="mt-5 flex items-start gap-2 text-sm text-stone">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-wood" />
            <span>
              {t.confirmation.deliveryTo} : {order.customerName}, {address} ({market.names[lang]})
            </span>
          </p>
          <Link href={trackHref} className="mt-5 inline-block text-sm font-medium text-pine underline underline-offset-2">
            {t.confirmation.track} →
          </Link>
        </aside>
      </div>
    </>
  );
}

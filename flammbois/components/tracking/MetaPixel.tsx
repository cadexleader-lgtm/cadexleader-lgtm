"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Meta (Facebook/Instagram) Pixel, loaded ONLY after the visitor accepts advertising cookies
 * (Quebec Law 25: tracking is off by default). The choice is kept in localStorage and can be
 * changed at any time with the "Gérer les cookies" link (event "fw:open-consent").
 */
const KEY = "fw-consent";
type Choice = "granted" | "denied";

type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };
declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

function loadPixel(id: string) {
  if (window.fbq) return;
  const q: unknown[] = [];
  const fbq: Fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else q.push(args);
  } as Fbq;
  fbq.queue = q;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  window.fbq = fbq;
  window._fbq = fbq;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  window.fbq("init", id);
}

const pending: Array<[string, Record<string, unknown>]> = [];

/**
 * Sends a standard Meta event. Without consent nothing is sent; with consent, an event fired
 * before the Pixel has finished loading is kept and sent as soon as it is ready.
 */
export function trackMeta(event: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  if (window.fbq) window.fbq("track", event, params ?? {});
  else if (localStorage.getItem(KEY) === "granted") pending.push([event, params ?? {}]);
}

function flushPending() {
  while (pending.length && window.fbq) {
    const [event, params] = pending.shift()!;
    window.fbq("track", event, params);
  }
}

export function MetaPixel({
  pixelId,
  labels,
  privacyHref,
}: {
  pixelId: string | null;
  privacyHref: string;
  labels: { text: string; accept: string; refuse: string; more: string };
}) {
  const pathname = usePathname();
  const [choice, setChoice] = useState<Choice | null | "unknown">("unknown");
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    const v = localStorage.getItem(KEY);
    setChoice(v === "granted" || v === "denied" ? v : null);
    const open = () => setChoice(null);
    window.addEventListener("fw:open-consent", open);
    return () => window.removeEventListener("fw:open-consent", open);
  }, []);

  // Load the Pixel and count a page view on every navigation, once consent is given.
  useEffect(() => {
    if (!pixelId || choice !== "granted") return;
    loadPixel(pixelId);
    const path = decodeURIComponent(pathname);
    if (lastPath.current !== path) {
      lastPath.current = path;
      trackMeta("PageView");
    }
    flushPending();
  }, [pixelId, choice, pathname]);

  const decide = useCallback((v: Choice) => {
    localStorage.setItem(KEY, v);
    setChoice(v);
    if (v === "denied" && window.fbq) window.fbq("consent", "revoke");
  }, []);

  if (!pixelId || choice !== null) return null;
  return (
    <div role="dialog" aria-live="polite" aria-label="Cookies" className="fixed inset-x-3 bottom-3 z-[80] mx-auto max-w-xl rounded-2xl bg-forest-950 p-4 text-cream shadow-[0_20px_50px_-20px_rgb(0_0_0/0.6)] ring-1 ring-cream/10 sm:inset-x-auto sm:right-4 sm:p-5">
      <p className="text-[0.88rem] leading-relaxed text-cream/85">
        {labels.text}{" "}
        <Link href={privacyHref} className="font-semibold text-cream underline underline-offset-2">
          {labels.more}
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => decide("granted")} className="h-10 flex-1 rounded-full bg-wood px-4 text-sm font-semibold text-ink hover:bg-ember">
          {labels.accept}
        </button>
        <button type="button" onClick={() => decide("denied")} className="h-10 flex-1 rounded-full px-4 text-sm font-semibold text-cream ring-1 ring-cream/30 hover:bg-cream/10">
          {labels.refuse}
        </button>
      </div>
    </div>
  );
}

/** Footer link that reopens the cookie choice. */
export function ManageCookiesLink({ label, className = "" }: { label: string; className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event("fw:open-consent"))} className={className}>
      {label}
    </button>
  );
}

/** Fires a Meta event once per key (e.g. a pre-order reference), even if the page is reloaded. */
export function TrackOnce({ id, event, params }: { id: string; event: string; params?: Record<string, unknown> }) {
  useEffect(() => {
    const k = `fw-tracked-${event}-${id}`;
    const fire = () => {
      if (!window.fbq || sessionStorage.getItem(k)) return false;
      trackMeta(event, params);
      sessionStorage.setItem(k, "1");
      return true;
    };
    if (fire()) return;
    // The Pixel loads asynchronously after consent: try again shortly.
    const t = setInterval(() => fire() && clearInterval(t), 800);
    const stop = setTimeout(() => clearInterval(t), 8000);
    return () => {
      clearInterval(t);
      clearTimeout(stop);
    };
  }, [id, event, params]);
  return null;
}

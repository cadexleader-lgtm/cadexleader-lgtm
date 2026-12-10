"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Pause, Play, Star } from "lucide-react";
import { emphasize } from "@/lib/emphasize";

export interface Slide {
  image: string;
  position?: string;
  kicker: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  secondary?: { label: string; href: string };
}

const pad = (n: number) => String(n).padStart(2, "0");

export function HeroSlider({
  slides,
  labels,
  mascot,
  assurances = [],
}: {
  slides: Slide[];
  labels: { prev: string; next: string; slide: string; pause: string; play: string };
  mascot?: { src: string; bubble: string };
  /** Short reassurances shown under the buttons (zero payment today, verified rating). */
  assurances?: Array<{ text: string; icon: "check" | "star" }>;
}) {
  const [index, setIndex] = useState(0);
  // The slideshow keeps running under the mouse; it only stops with the pause button
  // (or for visitors who ask their system to reduce motion).
  const [paused, setPaused] = useState(false);
  const go = useCallback((i: number) => setIndex((i + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(index + 1), 7000);
    return () => clearTimeout(t);
  }, [index, paused, go]);

  return (
    <section className="container-page pt-4 sm:pt-6" aria-roledescription="carousel">
      <div className="relative isolate flex min-h-[600px] flex-col overflow-hidden rounded-[2rem] bg-forest-950 sm:min-h-[640px] sm:rounded-[2.75rem] lg:min-h-[max(620px,min(78vh,740px))]">
        {slides.map((s, i) => (
          <div
            key={s.image}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${i === index ? "z-10 opacity-100" : "z-0 opacity-0"}`}
            aria-hidden={i !== index}
            role="group"
            aria-roledescription="slide"
            aria-label={labels.slide.replace("{n}", String(i + 1)).replace("{total}", String(slides.length))}
          >
            <Image
              src={s.image}
              alt=""
              fill
              priority={i === 0}
              sizes="(min-width: 1240px) 1200px, 100vw"
              className={`object-cover transition-transform duration-[9000ms] ease-out ${i === index ? "scale-[1.05]" : "scale-100"}`}
              style={{ objectPosition: s.position ?? "50% 50%" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-forest-950/10 to-transparent" />
          </div>
        ))}

        {/* Slide counter as a pill, top-left */}
        <div className="relative z-20 flex items-center justify-between p-4 sm:p-6">
          <span className="rounded-full bg-cream/90 px-3 py-1.5 text-[0.78rem] font-bold tabular-nums text-forest backdrop-blur">
            {pad(index + 1)} / {pad(slides.length)}
          </span>
        </div>

        <div className="relative z-20 mt-auto flex flex-col gap-4 p-3 sm:p-5 lg:flex-row lg:items-end lg:justify-between lg:p-6">
          {slides.map((s, i) =>
            i === index ? (
              <div key={i} className="max-w-[40rem] animate-fade-up rounded-[1.75rem] bg-cream/95 p-6 text-charcoal shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)] backdrop-blur-md sm:rounded-[2.25rem] sm:p-9">
                <p className="kicker">{s.kicker}</p>
                <h1 className="mt-4 text-[2.3rem] leading-[1.04] text-forest sm:text-[3.4rem] lg:text-[3.8rem]">{emphasize(s.title)}</h1>
                <p className="mt-4 max-w-xl text-[1.02rem] leading-[1.6] text-stone sm:text-[1.08rem]">{s.text}</p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link href={s.href} className="group inline-flex h-14 items-center gap-3 rounded-full bg-wood pl-7 pr-2 font-display text-[1rem] font-medium text-ink shadow-[0_12px_26px_-12px_rgb(147_96_26/0.8)] transition hover:-translate-y-0.5 hover:bg-ember">
                    {s.cta}
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink/10 transition group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>
                  {s.secondary && (
                    <Link href={s.secondary.href} className="inline-flex h-14 items-center rounded-full px-6 font-display text-[1rem] font-medium text-forest ring-1 ring-forest/20 transition hover:bg-sage-100">
                      {s.secondary.label}
                    </Link>
                  )}
                </div>
                {assurances.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-2 text-[0.82rem] font-semibold text-forest">
                    {assurances.map((a) => (
                      <li key={a.text} className="flex items-center gap-1.5 rounded-full bg-sage-100 px-3 py-1.5">
                        {a.icon === "star" ? <Star className="h-3.5 w-3.5 fill-wood text-wood" /> : <Check className="h-3.5 w-3.5 text-pine" />}
                        {a.text}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : null,
          )}

          {/* Round controls, bottom-right */}
          <div className="flex items-center gap-2 self-end rounded-full bg-forest-950/60 p-1.5 backdrop-blur">
            <button type="button" onClick={() => go(index - 1)} aria-label={labels.prev} className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-cream transition hover:bg-cream/15">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-1.5 px-1">
              {slides.map((s, i) => (
                <button
                  key={s.image}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={labels.slide.replace("{n}", String(i + 1)).replace("{total}", String(slides.length))}
                  aria-current={i === index}
                  className="flex h-6 cursor-pointer items-center"
                >
                  <span className={`block h-2 rounded-full transition-all duration-300 ${i === index ? "w-7 bg-wood" : "w-2 bg-cream/50 hover:bg-cream"}`} />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPaused((v) => !v)}
              aria-label={paused ? labels.play : labels.pause}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-cream/80 transition hover:bg-cream/15 hover:text-cream"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            </button>
            <button type="button" onClick={() => go(index + 1)} aria-label={labels.next} className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-cream text-forest transition hover:bg-wood hover:text-ink">
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {mascot && (
          <>
            <div aria-hidden className="pointer-events-none absolute right-[6%] top-16 z-20 hidden animate-pop-in items-start gap-2 [animation-delay:800ms] xl:flex">
              <p className="relative mt-6 max-w-[220px] rounded-[1.5rem] rounded-br-md bg-white px-4 py-3 text-[0.92rem] font-semibold leading-snug text-charcoal shadow-[0_14px_30px_-12px_rgb(0_0_0/0.5)]">
                {mascot.bubble}
              </p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={mascot.src} alt="" className="h-48 w-auto drop-shadow-[0_16px_24px_rgb(0_0_0/0.45)]" />
            </div>
          </>
        )}
      </div>
    </section>
  );
}

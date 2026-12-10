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

  const current = slides[index];
  return (
    <section className="container-page pt-4 sm:pt-6" aria-roledescription="carousel">
      <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12">
        {/* Photo, fully visible, in a rounded frame */}
        <div className="relative isolate aspect-[4/3] overflow-hidden rounded-[2rem] bg-forest-950 shadow-[var(--shadow-lift)] sm:aspect-[16/11] sm:rounded-[2.5rem] lg:order-2 lg:aspect-auto lg:h-[min(70vh,600px)]">
          {slides.map((s, i) => (
            <div
              key={s.image}
              className={`absolute inset-0 transition-opacity duration-[1200ms] ease-out ${i === index ? "z-10 opacity-100" : "z-0 opacity-0"}`}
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
                sizes="(min-width: 1024px) 55vw, 100vw"
                className={`object-cover transition-transform duration-[9000ms] ease-out ${i === index ? "scale-[1.04]" : "scale-100"}`}
                style={{ objectPosition: s.position ?? "50% 50%" }}
              />
            </div>
          ))}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-forest-950/60 to-transparent" />

          {mascot && (
            <div aria-hidden className="pointer-events-none absolute right-4 top-4 z-20 hidden animate-pop-in items-start gap-2 [animation-delay:800ms] xl:flex">
              <p className="mt-3 max-w-[200px] rounded-[1.4rem] rounded-tr-md bg-white px-4 py-2.5 text-[0.85rem] font-semibold leading-snug text-charcoal shadow-[0_14px_30px_-12px_rgb(0_0_0/0.5)]">
                {mascot.bubble}
              </p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={mascot.src} alt="" className="h-32 w-auto drop-shadow-[0_12px_18px_rgb(0_0_0/0.45)]" />
            </div>
          )}

          {/* Round controls, bottom of the photo */}
          <div className="absolute inset-x-3 bottom-3 z-20 flex items-center justify-between sm:inset-x-5 sm:bottom-5">
            <span className="rounded-full bg-cream/90 px-3 py-1.5 text-[0.78rem] font-bold tabular-nums text-forest backdrop-blur">
              {pad(index + 1)} / {pad(slides.length)}
            </span>
            <div className="flex items-center gap-1 rounded-full bg-forest-950/60 p-1 backdrop-blur">
              <button type="button" onClick={() => go(index - 1)} aria-label={labels.prev} className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-cream transition hover:bg-cream/15">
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
                    <span className={`block h-2 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-wood" : "w-2 bg-cream/50 hover:bg-cream"}`} />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setPaused((v) => !v)}
                aria-label={paused ? labels.play : labels.pause}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-cream/80 transition hover:bg-cream/15 hover:text-cream"
              >
                {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              </button>
              <button type="button" onClick={() => go(index + 1)} aria-label={labels.next} className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-cream text-forest transition hover:bg-wood hover:text-ink">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Text, directly on the page background */}
        <div key={index} className="animate-fade-up px-1 lg:order-1 lg:py-6">
          <p className="kicker">{current.kicker}</p>
          <h1 className="mt-4 text-[2.1rem] leading-[1.06] text-forest sm:text-[2.7rem] lg:text-[3.1rem]">{emphasize(current.title)}</h1>
          <p className="mt-4 max-w-lg text-[1.02rem] leading-[1.6] text-stone">{current.text}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href={current.href} className="group inline-flex h-13 items-center gap-3 rounded-full bg-wood pl-6 pr-1.5 font-display text-[0.98rem] font-medium text-ink shadow-[0_12px_26px_-12px_rgb(147_96_26/0.8)] transition hover:-translate-y-0.5 hover:bg-ember">
              {current.cta}
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink/10 transition group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
            {current.secondary && (
              <Link href={current.secondary.href} className="inline-flex h-13 items-center rounded-full px-5 font-display text-[0.98rem] font-medium text-forest ring-1 ring-forest/20 transition hover:bg-sage-100">
                {current.secondary.label}
              </Link>
            )}
          </div>
          {assurances.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2 text-[0.8rem] font-semibold text-forest">
              {assurances.map((a) => (
                <li key={a.text} className="flex items-center gap-1.5 rounded-full bg-sage-100 px-3 py-1.5">
                  {a.icon === "star" ? <Star className="h-3.5 w-3.5 fill-wood text-wood" /> : <Check className="h-3.5 w-3.5 text-pine" />}
                  {a.text}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

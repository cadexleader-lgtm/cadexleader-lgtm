"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { emphasize } from "@/lib/emphasize";

export interface Slide {
  image: string;
  alt: string;
  position?: string;
  kicker: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  secondary?: { label: string; href: string };
}

/** A compact, accessible image carousel keeps the mobile homepage focused. */
export function HeroSlider({
  slides,
  assurances = [],
  labels,
}: {
  slides: Slide[];
  assurances?: Array<{ text: string }>;
  labels: { previous: string; next: string; slide: string; pause: string; play: string };
}) {
  const slide = slides[0];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || slides.length < 2) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  if (!slide) return null;

  const activeSlide = slides[activeIndex] ?? slide;
  const activeSlideLabel = labels.slide
    .replace("{n}", String(activeIndex + 1))
    .replace("{total}", String(slides.length));

  return (
    <section className="bg-forest-950 text-cream">
      <div className="container-page grid gap-5 py-5 sm:gap-8 sm:py-8 lg:grid-cols-2 lg:items-center lg:gap-14 lg:py-12">
        <div
          className="relative order-1 aspect-[16/10] overflow-hidden rounded-2xl bg-forest shadow-[0_18px_42px_-24px_rgb(0_0_0/0.55)] ring-1 ring-cream/10 sm:aspect-[16/9] lg:order-2 lg:aspect-[4/3]"
          role="region"
          aria-roledescription="carousel"
          aria-label={activeSlideLabel}
        >
          <div className="absolute inset-0" role="group" aria-roledescription="slide" aria-label={activeSlideLabel}>
            <Image
              key={activeSlide.image}
              src={activeSlide.image}
              alt={activeSlide.alt}
              fill
              priority={activeIndex === 0}
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
              style={{ objectPosition: activeSlide.position ?? "50% 50%" }}
            />
          </div>

          {slides.length > 1 && (
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-3">
              <div className="flex items-center gap-2">
                {slides.map((item, index) => {
                  const itemLabel = labels.slide
                    .replace("{n}", String(index + 1))
                    .replace("{total}", String(slides.length));
                  return (
                    <button
                      key={item.image}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={itemLabel}
                      aria-pressed={activeIndex === index}
                      className={`h-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-forest-950 ${activeIndex === index ? "w-6 bg-wood" : "w-2.5 bg-cream/75 hover:bg-cream"}`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveIndex((current) => (current - 1 + slides.length) % slides.length)}
                  aria-label={labels.previous}
                  className="grid h-9 w-9 place-items-center rounded-full bg-forest-950/80 text-cream transition hover:bg-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wood"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPaused((paused) => !paused)}
                  aria-label={isPaused ? labels.play : labels.pause}
                  className="grid h-9 w-9 place-items-center rounded-full bg-forest-950/80 text-cream transition hover:bg-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wood"
                >
                  {isPaused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((current) => (current + 1) % slides.length)}
                  aria-label={labels.next}
                  className="grid h-9 w-9 place-items-center rounded-full bg-forest-950/80 text-cream transition hover:bg-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wood"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="order-2 py-1 sm:py-2 lg:order-1 lg:py-10">
          <p className="flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-cream/70">
            <span className="h-px w-8 bg-wood" aria-hidden="true" />
            {slide.kicker}
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-[2.55rem] leading-[1.02] tracking-tight sm:text-[3.35rem] lg:text-[min(4.25rem,6vw)]">
            {emphasize(slide.title)}
          </h1>
          <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-cream/80 sm:text-[1.05rem]">
            {slide.text}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href={slide.href} className="inline-flex h-12 items-center gap-2 rounded-lg bg-wood px-6 text-sm font-semibold text-ink transition hover:bg-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wood focus-visible:ring-offset-2 focus-visible:ring-offset-forest-950">
              {slide.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {slide.secondary && (
              <Link href={slide.secondary.href} className="text-sm font-semibold text-cream underline decoration-cream/30 underline-offset-4 transition hover:decoration-cream">
                {slide.secondary.label}
              </Link>
            )}
          </div>
          {assurances.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[0.8rem] text-cream/80">
              {assurances.map((assurance) => (
                <li key={assurance.text} className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-wood" aria-hidden="true" />
                  {assurance.text}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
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

/** A single, stable hero image keeps the mobile homepage focused and fast. */
export function HeroSlider({
  slides,
  assurances = [],
}: {
  slides: Slide[];
  assurances?: Array<{ text: string }>;
}) {
  const slide = slides[0];
  if (!slide) return null;

  return (
    <section className="bg-forest-950 text-cream">
      <div className="container-page grid gap-5 py-5 sm:gap-8 sm:py-8 lg:grid-cols-2 lg:items-center lg:gap-14 lg:py-12">
        <div className="relative order-1 aspect-[16/10] overflow-hidden rounded-2xl bg-forest shadow-[0_18px_42px_-24px_rgb(0_0_0/0.55)] ring-1 ring-cream/10 sm:aspect-[16/9] lg:order-2 lg:aspect-[4/3]">
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover"
            style={{ objectPosition: slide.position ?? "50% 50%" }}
          />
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

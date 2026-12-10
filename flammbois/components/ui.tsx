import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { HeroBackdrop } from "@/components/site/HeroBackdrop";
import { AMBIANCE } from "@/lib/illustrations";

type Variant = "primary" | "secondary" | "ghost" | "light" | "wood" | "outline-light";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-forest text-cream hover:bg-pine shadow-[0_10px_24px_-12px_rgb(31_59_45/0.65)] [&>svg:last-child]:bg-cream/15",
  secondary: "bg-white text-forest ring-1 ring-line hover:ring-forest/30 shadow-[var(--shadow-soft)] [&>svg:last-child]:bg-sage-100",
  ghost: "text-forest hover:bg-sage-100",
  light: "bg-cream text-forest hover:bg-white [&>svg:last-child]:bg-forest/10",
  wood: "bg-wood text-ink hover:bg-ember shadow-[0_10px_24px_-12px_rgb(147_96_26/0.75)] [&>svg:last-child]:bg-ink/10",
  "outline-light": "text-cream ring-1 ring-cream/35 hover:bg-cream/10 hover:ring-cream/60 [&>svg:last-child]:bg-cream/15",
};
const SIZES: Record<Size, string> = {
  sm: "h-10 pl-4 pr-1.5 text-sm gap-2 [&>svg:last-child]:h-7 [&>svg:last-child]:w-7",
  md: "h-12 pl-5 pr-1.5 text-[0.95rem] gap-2.5 [&>svg:last-child]:h-9 [&>svg:last-child]:w-9",
  lg: "h-14 pl-7 pr-2 text-base gap-3 [&>svg:last-child]:h-10 [&>svg:last-child]:w-10",
};

/** Pill buttons; a trailing icon sits in its own round "knob" (Flammbois signature). */
export function btn(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `group/btn inline-flex cursor-pointer items-center justify-center rounded-full font-display font-medium tracking-[-0.01em] transition duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&>svg:last-child]:shrink-0 [&>svg:last-child]:rounded-full [&>svg:last-child]:p-2 [&>svg:last-child]:transition-transform hover:[&>svg:last-child]:translate-x-0.5 ${VARIANTS[variant]} ${SIZES[size]} ${extra}`;
}

export function ButtonLink({
  variant,
  size,
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; size?: Size }) {
  return <Link className={btn(variant, size, className)} {...props} />;
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = "left",
  action,
  tone = "dark",
  index,
}: {
  kicker?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  action?: ReactNode;
  tone?: "dark" | "light";
  index?: string;
}) {
  const muted = tone === "dark" ? "text-stone" : "text-cream/60";
  const pill = tone === "dark" ? "kicker" : "kicker bg-cream/10 text-wood-100";
  if (align === "center") {
    return (
      <div className="mx-auto mb-12 max-w-2xl text-center">
        {kicker && <p className={`${pill} mb-4`}>{kicker}</p>}
        <h2 className={`text-[2.2rem] leading-[1.05] sm:text-[3rem] ${tone === "dark" ? "text-forest" : "text-cream"}`}>{title}</h2>
        {subtitle && <p className={`mt-4 text-[1.05rem] leading-relaxed ${muted}`}>{subtitle}</p>}
      </div>
    );
  }
  return (
    <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {(kicker || index) && (
          <p className={`${pill} mb-4`}>
            {index && <span className="tabular-nums">{index}</span>}
            {kicker}
          </p>
        )}
        <h2 className={`text-[2.1rem] leading-[1.05] sm:text-[2.8rem] ${tone === "dark" ? "text-forest" : "text-cream"}`}>{title}</h2>
        {subtitle && <p className={`mt-3 max-w-xl text-[1rem] leading-relaxed ${muted}`}>{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

const TONES = {
  neutral: "bg-cream-200 text-charcoal",
  info: "bg-sage-100 text-pine",
  success: "bg-[#e3efe6] text-success",
  warning: "bg-wood-100 text-wood-600",
  danger: "bg-[#f6e3df] text-danger",
} as const;

export function Badge({ tone = "neutral", children, className = "" }: { tone?: keyof typeof TONES; children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.75rem] font-bold ${TONES[tone]} ${className}`}>{children}</span>
  );
}

export function Breadcrumbs({ items, tone = "dark" }: { items: Array<{ label: string; href?: string }>; tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${light ? "text-cream/60" : "text-stone"}`}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden className={light ? "text-cream/35" : "text-stone/50"}>/</span>}
            {it.href ? (
              <Link href={it.href} className={light ? "hover:text-cream" : "hover:text-forest"}>
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className={light ? "text-cream" : "text-charcoal"}>{it.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  kicker,
  title,
  intro,
  image = AMBIANCE.livingRoom,
  imagePosition,
  breadcrumbs,
  children,
}: {
  kicker?: string;
  title: string;
  intro?: string;
  /** Real photo behind the header: a page header is never left empty. */
  image?: string;
  imagePosition?: string;
  breadcrumbs?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="container-page pt-4 sm:pt-6">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-forest-950 text-cream sm:rounded-[2.75rem]">
        <HeroBackdrop src={image} position={imagePosition} />
        <div className="relative px-6 py-14 sm:px-12 sm:py-20 lg:px-16">
          {breadcrumbs && <div className="mb-6">{breadcrumbs}</div>}
          {kicker && <p className="kicker mb-5 bg-cream/10 text-wood-100">{kicker}</p>}
          <h1 className="max-w-4xl text-[2.5rem] leading-[1.02] sm:text-[3.8rem]">{title}</h1>
          {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/80">{intro}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

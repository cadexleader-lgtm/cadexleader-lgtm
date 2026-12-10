/**
 * Official public address of the site: canonical URLs, sitemap, robots.txt, e-mails.
 * Set NEXT_PUBLIC_SITE_URL in Vercel once the domain is connected
 * (e.g. https://www.flammbois.com). Until then the Vercel production address is used.
 */
function clean(v: string | undefined): string | null {
  const s = v?.trim().replace(/\/+$/, "");
  return s && /^https?:\/\//.test(s) ? s : null;
}

const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();

export const CANONICAL_ORIGIN =
  clean(process.env.NEXT_PUBLIC_SITE_URL) ?? (vercelProd ? `https://${vercelProd}` : "https://www.flammbois.com");

export function siteUrl(): string {
  if (process.env.NODE_ENV === "production") return CANONICAL_ORIGIN;
  return clean(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000";
}

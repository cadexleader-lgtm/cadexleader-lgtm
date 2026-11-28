import type { NextConfig } from "next";

const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : undefined;

const nextConfig: NextConfig = {
  serverExternalPackages: ["@electric-sql/pglite"],
  outputFileTracingIncludes: {
    "/**": ["./db/migrations/**/*"],
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.supabase.co" },
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
      ...(supabaseHost ? [{ protocol: "https" as const, hostname: supabaseHost }] : []),
    ],
  },
  poweredByHeader: false,
  experimental: {
    // Photo uploads go through Server Actions (default limit: 1 MB). Photos are
    // resized in the browser first; Vercel caps request bodies at 4.5 MB.
    serverActions: { bodySizeLimit: "4mb" },
  },
  // Short, guessable addresses for the legal pages (Canada is the live market).
  async redirects() {
    const fr: Array<[string, string]> = [
      ["mentions-legales", "mentions-legales"],
      ["cgv", "conditions-generales-de-vente"],
      ["conditions-generales-de-vente", "conditions-generales-de-vente"],
      ["politique-de-confidentialite", "politique-de-confidentialite"],
      ["confidentialite", "politique-de-confidentialite"],
      ["remboursement", "politique-d-annulation"],
      ["politique-d-annulation", "politique-d-annulation"],
      ["retours", "retours-et-reclamations"],
    ];
    const en: Array<[string, string]> = [
      ["legal-notice", "legal-notice"],
      ["terms", "terms-of-sale"],
      ["terms-of-sale", "terms-of-sale"],
      ["privacy", "privacy-policy"],
      ["privacy-policy", "privacy-policy"],
      ["refund-policy", "cancellation-policy"],
      ["returns", "returns-and-claims"],
    ];
    return [
      ...fr.flatMap(([from, to]) => [
        { source: `/${from}`, destination: `/ca/informations/${to}`, permanent: true },
        { source: `/ca/${from}`, destination: `/ca/informations/${to}`, permanent: true },
        { source: `/ca/legal/${from}`, destination: `/ca/informations/${to}`, permanent: true },
      ]),
      ...en.flatMap(([from, to]) => [
        { source: `/${from}`, destination: `/ca/en/legal/${to}`, permanent: true },
        { source: `/ca/en/${from}`, destination: `/ca/en/legal/${to}`, permanent: true },
      ]),
      { source: "/a-propos", destination: "/ca/a-propos", permanent: true },
      { source: "/about", destination: "/ca/en/about", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;

import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { siteUrl } from "@/lib/site-url";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: "Flammbois", template: "%s · Flammbois" },
  applicationName: "Flammbois",
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#132219",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const h = await headers();
  const raw = h.get("x-flammbois-lang");
  const lang = raw === "en" || raw === "de" ? raw : "fr";
  return (
    <html lang={lang}>
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}

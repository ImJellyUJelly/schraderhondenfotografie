import type { Metadata } from "next";
import { siteConfig } from "../lib/site-config";
import "./globals.css";
export const dynamic = "force-dynamic";
export function generateMetadata(): Metadata {
  const { publicUrl, indexable } = siteConfig();
  return {
    title: "Hondenfotografie Eindhoven | Schräder Fotografie",
    description: "Hondenfotografie en dierenfotografie in regio Eindhoven door Schräder Fotografie. Bekijk het werk en vraag eenvoudig een fotoshoot op maat aan voor jouw dier.",
    metadataBase: publicUrl ? new URL(publicUrl) : undefined,
    alternates: publicUrl ? { canonical: publicUrl } : undefined,
    robots: { index: indexable, follow: indexable },
    openGraph: { title: "Schräder Fotografie | Hondenfotografie Eindhoven", description: "Jouw dier, helemaal zichzelf. Vraag een fotoshoot op maat aan in regio Eindhoven.", locale: "nl_NL", type: "website", siteName: "Schräder Fotografie", ...(publicUrl ? { url: publicUrl } : {}) },
    icons: { icon: "/favicon.svg" },
  };
}
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="nl"><body>{children}</body></html>;
}

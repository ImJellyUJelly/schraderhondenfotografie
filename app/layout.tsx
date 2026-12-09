import type { Metadata } from "next";
import { siteConfig } from "../lib/site-config";
import { seo } from "../lib/seo.mjs";
import { heroPhotos } from "../lib/photos";
import "./globals.css";
export const dynamic = "force-dynamic";
export function generateMetadata(): Metadata {
  const { publicUrl, indexable } = siteConfig();
  const images = heroPhotos.filter(photo => photo.src).slice(0, 1).map(photo => ({ url: photo.src, alt: photo.alt }));
  return {
    title: seo.title,
    description: seo.description,
    metadataBase: publicUrl ? new URL(publicUrl) : undefined,
    alternates: publicUrl ? { canonical: `${publicUrl}/` } : undefined,
    robots: { index: indexable, follow: indexable,
      googleBot: { index: indexable, follow: indexable, "max-image-preview": "large" } },
    openGraph: { title: seo.title, description: seo.description, locale: "nl_NL", type: "website",
      siteName: seo.businessName, images, ...(publicUrl ? { url: `${publicUrl}/` } : {}) },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images },
    icons: { icon: "/favicon.svg" },
  };
}
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="nl"><body>{children}</body></html>;
}

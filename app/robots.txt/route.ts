export const dynamic = "force-static";
import { siteConfig } from "../../lib/site-config";
export function GET() {
  const { indexable, publicUrl } = siteConfig();
  const text = indexable ? `User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${publicUrl}/sitemap.xml\n` : "User-agent: *\nDisallow: /\n";
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}

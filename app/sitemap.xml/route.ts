export const dynamic = "force-static";
import { siteConfig } from "../../lib/site-config";
import { heroPhotos } from "../../lib/photos";
import { buildImageSitemap } from "../../lib/seo.mjs";
export function GET() {
  const { indexable, publicUrl } = siteConfig();
  if (!indexable || !publicUrl) return new Response("Not found", { status: 404 });
  return new Response(buildImageSitemap(publicUrl, heroPhotos), { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "no-store" } });
}

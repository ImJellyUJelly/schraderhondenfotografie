import { siteConfig } from "../../lib/site-config";
export function GET() {
  const { indexable, publicUrl } = siteConfig();
  if (!indexable || !publicUrl) return new Response("Not found", { status: 404 });
  const url = publicUrl.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}/</loc></url></urlset>`, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "no-store" } });
}

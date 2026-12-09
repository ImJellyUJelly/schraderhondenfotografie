import { env } from "cloudflare:workers";
import { normalizeSiteOrigin } from "./seo.mjs";
export function siteConfig() {
  const publicUrl = normalizeSiteOrigin(env.SITE_PUBLIC_URL);
  const indexable = env.SITE_INDEXABLE === "true" && Boolean(publicUrl);
  return { publicUrl, indexable, mailReady: Boolean(env.RESEND_API_KEY && env.MAIL_FROM) };
}

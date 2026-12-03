import { env } from "cloudflare:workers";
export function siteConfig() {
  const publicUrl = env.SITE_PUBLIC_URL?.replace(/\/$/, "");
  const indexable = env.SITE_INDEXABLE === "true" && Boolean(publicUrl);
  return { publicUrl, indexable, mailReady: Boolean(env.RESEND_API_KEY && env.MAIL_FROM) };
}

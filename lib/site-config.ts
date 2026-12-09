import { normalizeSiteOrigin } from "./seo.mjs";
export function siteConfig() {
  const publicUrl = normalizeSiteOrigin(process.env.SITE_PUBLIC_URL);
  const indexable = process.env.SITE_INDEXABLE === "true" && Boolean(publicUrl);
  const contactMode = process.env.CONTACT_MODE === "netlify" ? "netlify" : "email";
  const mailReady = contactMode === "netlify" || Boolean(process.env.RESEND_API_KEY && process.env.MAIL_FROM);
  return { publicUrl, indexable, contactMode, mailReady } as const;
}

import { normalizeSiteOrigin } from "./seo.mjs";
import { normalizeFormEndpoint } from "./contact-config.mjs";

export function siteConfig() {
  const publicUrl = normalizeSiteOrigin(process.env.SITE_PUBLIC_URL);
  const indexable = process.env.SITE_INDEXABLE === "true" && Boolean(publicUrl);
  const contactMode = process.env.CONTACT_MODE === "netlify" ? "netlify" : "external";
  const contactEndpoint = normalizeFormEndpoint(process.env.CONTACT_FORM_URL);
  const mailReady = contactMode === "netlify" || Boolean(contactEndpoint);
  return { publicUrl, indexable, contactMode, contactEndpoint, mailReady } as const;
}

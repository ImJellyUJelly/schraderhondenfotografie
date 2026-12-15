import assert from "node:assert/strict";
import { readFile, access, readdir, rm } from "node:fs/promises";
import path from "node:path";
import { normalizeFormEndpoint } from "../lib/contact-config.mjs";

const root = path.resolve("out");
// Used only by the old host; it has no role in the Pages artifact.
await rm(path.join(root, "__forms.html"), { force: true });
const html = await readFile(path.join(root, "index.html"), "utf8");
const domain = (await readFile(path.join(root, "CNAME"), "utf8")).trim();
const origin = `https://${domain}`;
assert.ok(html.includes('lang="nl"'));
const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
assert.equal(canonical?.[1].replace(/\/$/, ""), origin);
assert.ok(html.includes("Jouw beste vriend"));
assert.ok(!html.includes("jelleschrader@gmail.com"), "Recipient must stay private");
assert.ok(!html.includes('action="/__forms.html"'), "Pages must not submit to Netlify Forms");
assert.ok(!html.includes('action="/api/contact"'), "Pages has no contact API");
const endpoint = normalizeFormEndpoint(process.env.CONTACT_FORM_URL);
const form = html.match(/<form\b[^>]*>[\s\S]*?<\/form>/)?.[0];
assert.ok(form, "Contact form must exist");
if (endpoint) {
  assert.ok(form.includes(`action="${endpoint.replace(/&/g, "&amp;")}"`));
  assert.ok(!form.includes("disabled="), "Configured form must be enabled");
  assert.ok(form.includes('name="_gotcha"'));
} else {
  assert.ok(form.includes("disabled="), "Unconfigured form must not pretend to send");
  assert.ok(form.includes("Het contactformulier is tijdelijk niet beschikbaar."));
}
await access(path.join(root, ".nojekyll"));
await access(path.join(root, "404.html"));
for (const match of html.matchAll(/(?:src|href)="(\/(?:_next|photos|fonts)\/[^"?]+)(?:\?[^\"]*)?"/g)) {
  await access(path.join(root, match[1]));
}
const robots = await readFile(path.join(root, "robots.txt"), "utf8");
assert.ok(robots.includes("Allow: /"));
assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
const sitemap = await readFile(path.join(root, "sitemap.xml"), "utf8");
assert.ok(sitemap.includes(`<loc>${origin}/</loc>`));
assert.equal((sitemap.match(/<image:image>/g) || []).length, 2);
// Old server code and recipient addresses must never leak into deployed assets.
async function checkPublicFiles(directory) {
  for (const item of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, item.name);
    if (item.isDirectory()) await checkPublicFiles(file);
    else if (/\.(?:html|js|json|txt|xml)$/.test(item.name)) {
      assert.ok(!(await readFile(file, "utf8")).includes("jelleschrader@gmail.com"), `Recipient leaked into ${file}`);
    }
  }
}
await checkPublicFiles(root);
console.log("Pages export verified: HTML, assets, 404, domain, SEO, form target and private recipient.");

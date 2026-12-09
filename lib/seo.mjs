export const seo = {
  title: "Honden- en puppyfotografie Eindhoven | Schräder Fotografie",
  description: "Hondenfotografie en puppyfotografie in Eindhoven en omgeving. Laat jouw hond of puppy vastleggen door Schräder Fotografie en vraag een fotoshoot op maat aan.",
  businessName: "Schräder Fotografie",
  area: "Eindhoven en omgeving",
};

/** @param {string | undefined} value */
export function normalizeSiteOrigin(value) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.origin : undefined;
  } catch { return undefined; }
}

/** @param {string | undefined} origin @param {{src: string, alt: string}[]} photos */
export function buildStructuredData(origin, photos) {
  const base = origin ? `${origin}/` : "";
  const images = photos.filter(photo => photo.src).map(photo => ({
    "@type": "ImageObject", contentUrl: origin ? new URL(photo.src, base).href : photo.src, caption: photo.alt,
  }));
  const areaServed = { "@type": "Place", name: seo.area };
  const provider = { "@id": `${base}#business` };
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": provider["@id"], name: seo.businessName,
      description: "Fotografie en fotoshoots voor honden en puppy’s in Eindhoven en omgeving.",
      ...(origin ? { url: base } : {}), areaServed, image: images,
    },
    { "@type": "WebSite", "@id": `${base}#website`, name: seo.businessName,
      ...(origin ? { url: base } : {}), inLanguage: "nl-NL", publisher: provider,
    },
    { "@type": "WebPage", "@id": `${base}#webpage`, name: seo.title, description: seo.description,
      ...(origin ? { url: base } : {}), inLanguage: "nl-NL", isPartOf: { "@id": `${base}#website` },
      about: [{ "@id": `${base}#hondenfotografie` }, { "@id": `${base}#puppyfotografie` }], image: images,
    },
    ...[
      ["hondenfotografie", "Hondenfotografie", "Fotoshoots voor honden in Eindhoven en omgeving"],
      ["puppyfotografie", "Puppyfotografie", "Fotoshoots voor puppy’s in Eindhoven en omgeving"],
    ].map(([id, type, name]) => ({ "@type": "Service", "@id": `${base}#${id}`, name, serviceType: type,
      provider, areaServed, url: `${base}#fotoshoot`, image: images,
    })),
  ] };
}

/** @param {string} value */
const xmlEscape = value => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/** @param {string} origin @param {{src: string}[]} photos */
export function buildImageSitemap(origin, photos) {
  const base = `${origin}/`;
  const images = [...new Set(photos.filter(photo => photo.src).map(photo => new URL(photo.src, base).href))];
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"><url><loc>${xmlEscape(base)}</loc>${images.map(url => `<image:image><image:loc>${xmlEscape(url)}</image:loc></image:image>`).join("")}</url></urlset>`;
}
